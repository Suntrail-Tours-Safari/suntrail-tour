"use client";

/**
 * Admin dashboard for circuits  ->  app/admin/circuits/page.tsx
 *
 * Where data lives: your circuits are a static file (data/circuits.ts), and a
 * deployed Next.js site can't write to its own files. So this dashboard keeps
 * new circuits and edits as drafts in this browser (localStorage) and, once a
 * circuit is ready, gives you the TypeScript block to paste into
 * data/circuits.ts. To move to a database later, replace `persist` and
 * `discard` below with API calls; the form and types stay the same.
 *
 * Access: protect /admin before deploying (middleware, basic auth or your
 * login). Nothing here is secret, but you don't want it public.
 */

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download, Pencil, Plus, Trash2, X } from "lucide-react";
import { circuitsData } from "@/data/circuits";
import type { Circuit } from "@/types/circuits";
import CircuitForm from "@/components/dashboard/admin/CircuitForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  circuitToDraft,
  draftToCircuit,
  emptyDraft,
  loadLocal,
  saveLocal,
  toTypeScript,
  type CircuitDraft,
} from "@/lib/circuit-admin";

type Status = "Publié" | "Modifié" | "Brouillon";
type Row = { circuit: Circuit; status: Status };
type Editing = { draft: CircuitDraft; base?: Circuit };

const STATUS_STYLE: Record<Status, string> = {
  Publié: "bg-[var(--teal-deep)]/10 text-[var(--teal-deep)]",
  Modifié: "bg-[var(--gold)]/25 text-[var(--ink)]",
  Brouillon: "bg-[var(--sand)]/70 text-[var(--ink)]/80",
};
export default function page() {
  const [local, setLocal] = useState<Record<number, Circuit>>({});
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState<Editing | null>(null);
  const [exported, setExported] = useState<Circuit | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLocal(loadLocal());
    setReady(true);
  }, []);

  const rows: Row[] = useMemo(() => {
    const published = circuitsData.map<Row>((c) =>
      local[c.id]
        ? { circuit: local[c.id], status: "Modifié" }
        : { circuit: c as Circuit, status: "Publié" },
    );
    const drafts = Object.values(local)
      .filter((c) => !circuitsData.some((p) => p.id === c.id))
      .map<Row>((c) => ({ circuit: c, status: "Brouillon" }));
    return [...published, ...drafts];
  }, [local]);

  const nextId = useMemo(
    () => Math.max(0, ...rows.map((r) => r.circuit.id)) + 1,
    [rows],
  );

  const byTheme = useMemo(() => {
    const counts = new Map<string, number>();
    rows.forEach((r) =>
      counts.set(
        r.circuit.categorie,
        (counts.get(r.circuit.categorie) ?? 0) + 1,
      ),
    );
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [rows]);

  const pending = rows.filter((r) => r.status !== "Publié").length;

  /* ---- persistence: swap these two for API calls when you have a backend ---- */
  function persist(circuit: Circuit) {
    setLocal((prev) => {
      const next = { ...prev, [circuit.id]: circuit };
      saveLocal(next);
      return next;
    });
  }
  function discard(id: number) {
    setLocal((prev) => {
      const { [id]: _removed, ...rest } = prev;
      saveLocal(rest);
      return rest;
    });
  }

  /* -------------------------------------------------------------------------- */

  async function copyCode(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the code is still selectable in the panel */
    }
  }

  function downloadJson(c: Circuit) {
    const blob = new Blob([JSON.stringify(c, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${c.slug || "circuit"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function startDuplicate(c: Circuit) {
    const draft = circuitToDraft(c);
    setEditing({
      draft: {
        ...draft,
        id: nextId,
        slug: `${c.slug}-copie`,
        title: `${c.title} (copie)`,
      },
    });
  }

  /* --------------------------------- editor --------------------------------- */
  if (editing) {
    const editingId = editing.draft.id;
    return (
      <main className="">
        <CircuitForm
          key={
            editingId + (editing.base ? "-edit" : "-new") + editing.draft.slug
          }
          initial={editing.draft}
          base={editing.base}
          otherSlugs={rows
            .filter((r) => r.circuit.id !== editingId)
            .map((r) => r.circuit.slug)}
          onSaveDraft={persist}
          onExport={(c) => setExported(c)}
          onCancel={() => setEditing(null)}
        />
        {exported && (
          <ExportPanel
            circuit={exported}
            copied={copied}
            onCopy={copyCode}
            onDownload={downloadJson}
            onClose={() => setExported(null)}
          />
        )}
      </main>
    );
  }

  /* --------------------------------- dashboard ------------------------------- */
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 py-10">
      <div className="px-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-[var(--ink)]">
              Circuits
            </h1>
            <p className="mt-1 text-sm text-[var(--ink)]/60">
              Ajoutez un circuit, modifiez-en un existant, puis copiez le code
              dans data/circuits.ts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditing({ draft: emptyDraft(nextId) })}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--teal-deep)] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Nouveau circuit
          </button>
        </header>

        <dl className="mt-8 grid gap-6 border-y border-[var(--sand)] py-6 sm:grid-cols-[auto_auto_1fr] sm:gap-12">
          <div>
            <dt className="text-sm text-[var(--ink)]/60">Circuits</dt>
            <dd className="mt-1 text-3xl font-semibold text-[var(--ink)]">
              {rows.length}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--ink)]/60">
              À copier dans le fichier
            </dt>
            <dd className="mt-1 text-3xl font-semibold text-[var(--ink)]">
              {ready ? pending : "…"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--ink)]/60">Par thème</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {byTheme.map(([theme, n]) => (
                <span
                  key={theme}
                  className="rounded-full border border-[var(--sand)] px-3 py-1 text-sm text-[var(--ink)]"
                >
                  {theme} <span className="font-semibold">{n}</span>
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-8">
          <Table className="min-w-[44rem] text-left text-[var(--ink)]">
            <caption className="sr-only">Liste des circuits</caption>
            <TableHeader>
              <TableRow className="border-[var(--sand)] hover:bg-transparent">
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  Circuit
                </TableHead>
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  Thème
                </TableHead>
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  Formule
                </TableHead>
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  Durée
                </TableHead>
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  Prix
                </TableHead>
                <TableHead className="py-3 pr-4 text-[var(--ink)]/60">
                  État
                </TableHead>
                <TableHead className="py-3 text-right text-[var(--ink)]/60">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ circuit: c, status }) => (
                <TableRow
                  key={c.id}
                  className="border-[var(--sand)]/70 hover:bg-[var(--sand)]/20"
                >
                  <TableCell className="py-3 pr-4 whitespace-normal">
                    <div className="font-medium text-[var(--ink)]">
                      {c.title}
                    </div>
                    <div className="text-xs text-[var(--ink)]/50">
                      /{c.slug}
                    </div>
                  </TableCell>
                  <TableCell className="py-3 pr-4 text-[var(--ink)]">
                    {c.categorie}
                  </TableCell>
                  <TableCell className="py-3 pr-4 text-[var(--ink)]">
                    {c.category}
                  </TableCell>
                  <TableCell className="py-3 pr-4 text-[var(--ink)]">
                    {c.duration} jours
                  </TableCell>
                  <TableCell className="py-3 pr-4 text-[var(--ink)]">
                    {c.price}
                  </TableCell>
                  <TableCell className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[status]}`}
                    >
                      {status}
                    </span>
                  </TableCell>
                  <TableCell className="py-3">
                    <div className="flex justify-end gap-1">
                      <RowButton
                        label="Modifier"
                        onClick={() =>
                          setEditing({ draft: circuitToDraft(c), base: c })
                        }
                      >
                        <Pencil className="h-4 w-4" />
                      </RowButton>
                      <RowButton
                        label="Dupliquer"
                        onClick={() => startDuplicate(c)}
                      >
                        <Copy className="h-4 w-4" />
                      </RowButton>
                      <RowButton
                        label="Voir le code"
                        onClick={() =>
                          setExported(draftToCircuit(circuitToDraft(c), c))
                        }
                      >
                        <Download className="h-4 w-4" />
                      </RowButton>
                      {status !== "Publié" && (
                        <RowButton
                          label={
                            status === "Brouillon"
                              ? "Supprimer le brouillon"
                              : "Annuler mes modifications"
                          }
                          onClick={() => discard(c.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </RowButton>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {exported && (
          <ExportPanel
            circuit={exported}
            copied={copied}
            onCopy={copyCode}
            onDownload={downloadJson}
            onClose={() => setExported(null)}
          />
        )}
      </div>
    </main>
  );
}

function RowButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="rounded-md p-2 text-[var(--ink)]/60 transition hover:bg-[var(--sand)]/50 hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--teal-deep)]"
    >
      {children}
    </button>
  );
}

function ExportPanel({
  circuit,
  copied,
  onCopy,
  onDownload,
  onClose,
}: {
  circuit: Circuit;
  copied: boolean;
  onCopy: (text: string) => void;
  onDownload: (c: Circuit) => void;
  onClose: () => void;
}) {
  const code = useMemo(() => toTypeScript(circuit), [circuit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Code du circuit ${circuit.title}`}
      className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--ink)]/50 p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-xl bg-[var(--paper)] shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--sand)] p-5">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink)]">
              {circuit.title} est prêt
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[var(--ink)]/65">
              Collez ce bloc dans le tableau{" "}
              <code className="rounded bg-[var(--sand)]/50 px-1">
                circuitsData
              </code>{" "}
              de{" "}
              <code className="rounded bg-[var(--sand)]/50 px-1">
                data/circuits.ts
              </code>
              . Si un circuit avec l'id {circuit.id} existe déjà, remplacez-le.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-md p-1.5 hover:bg-[var(--sand)]/50"
          >
            <X className="h-5 w-5 text-[var(--ink)]/70" />
          </button>
        </div>
        <pre className="min-h-0 flex-1 overflow-auto bg-[var(--ink)] p-5 text-xs leading-relaxed text-[var(--paper)]">
          <code>{code}</code>
        </pre>
        <div className="flex justify-end gap-2 border-t border-[var(--sand)] p-4">
          <button
            type="button"
            onClick={() => onDownload(circuit)}
            className="rounded-md px-4 py-2 text-sm text-[var(--ink)]/75 hover:bg-[var(--sand)]/50"
          >
            Télécharger en JSON
          </button>
          <button
            type="button"
            onClick={() => onCopy(code)}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--teal-deep)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Code copié" : "Copier le code"}
          </button>
        </div>
      </div>
    </div>
  );
}
