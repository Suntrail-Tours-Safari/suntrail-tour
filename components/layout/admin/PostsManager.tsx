"use client";

import { useMemo, useState, useTransition } from "react";
import {
  EyeOff,
  ImageOff,
  Loader2,
  Pencil,
  PencilLine,
  Search,
  SquareArrowOutUpRight,
  Trash2,
  Upload,
} from "lucide-react";

import QuickEditDialog from "@/components/layout/admin/QuickEditDialog";
import { Input } from "@/components/ui/input";
import { deletePost, publishPost, unpublishPost } from "@/app/admin/actions";
import type { ActionResult, AdminPost, PostStatus } from "@/lib/admin/types";

const STATUS: Record<PostStatus, { label: string; cls: string }> = {
  draft: { label: "Brouillon", cls: "bg-amber-100 text-amber-900" },
  published: { label: "Publié", cls: "bg-emerald-100 text-emerald-900" },
  changed: {
    label: "Modifications non publiées",
    cls: "bg-sky-100 text-sky-900",
  },
  scheduled: { label: "Programmé", cls: "bg-violet-100 text-violet-900" },
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const btn =
  "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50";
const pill = (on: boolean) =>
  `flex min-h-10 items-center justify-center rounded-xl border px-3 py-2 text-center text-sm leading-tight transition-colors ${
    on
      ? "border-emerald-950 bg-emerald-950 text-amber-50"
      : "border-stone-300 bg-white text-stone-700 hover:border-emerald-800"
  }`;

const base =
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border text-[12px] font-medium transition disabled:cursor-not-allowed disabled:opacity-50";
const iconBtn = `${base} h-15! w-15!`;
const textBtn = `${base} h-9 px-4`;
const linkBtn = `${base} h-11 gap-2 px-4 text-[12px]`;

const tone = {
  neutral:
    "border-stone-300! bg-white! text-stone-700! hover:bg-stone-50! hover:border-emerald-800! hover:text-emerald-800!",
  primary:
    "border-emerald-900! bg-emerald-900! text-amber-50! hover:bg-emerald-800!",
  danger: "border-red-200! bg-white! text-red-700! hover:bg-red-50!",
  dangerSolid: "border-red-700! bg-red-700! text-white! hover:bg-red-600!",
};

export default function PostsManager({
  posts,
  studioUrl,
}: {
  posts: AdminPost[];
  studioUrl: string;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | PostStatus>("all");
  const [lang, setLang] = useState<"all" | "fr" | "en">("all");
  const [editing, setEditing] = useState<AdminPost | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [result, setResult] = useState<ActionResult | null>(null);
  const [pending, start] = useTransition();

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: posts.length };
    posts.forEach((p) => (c[p.status] = (c[p.status] ?? 0) + 1));
    return c;
  }, [posts]);

  const rows = useMemo(() => {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (lang !== "all" && p.language !== lang) return false;
      const hay = norm(
        [p.title, p.slug, p.category, ...p.authors].filter(Boolean).join(" "),
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [posts, query, status, lang]);

  const run = (id: string, action: (id: string) => Promise<ActionResult>) => {
    setBusyId(id);
    setConfirmId(null);
    start(async () => {
      setResult(await action(id));
      setBusyId(null);
    });
  };

  const editUrl = (id: string) => `${studioUrl}/structure/post;${id}`;

  return (
    <div>
      {result && (
        <p
          role="status"
          className={`mb-6 rounded-xl border px-4 py-3 text-sm  ${
            result.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {result.message}
        </p>
      )}

      <div className="flex flex-col gap-4 bg-white px-10 py-16 rounded-xl">
        <div role="search" className="relative w-full max-w-3xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 z-10 h-6 w-6 -translate-y-1/2 text-stone-500"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par titre, slug, catégorie, auteur…"
            aria-label="Rechercher un article"
            className="
                h-11 !w-full appearance-none rounded-full border-stone-300 bg-white
                !pl-11 pr-4 text-base text-stone-900 shadow-none
                placeholder:text-stone-400
                focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-700/20
                [&::-webkit-search-cancel-button]:hidden
                [&::-webkit-search-decoration]:hidden
            "
          />
        </div>

        <div className="flex flex-col gap-4">
          {/* Status: 3 columns on mobile, 5 from md */}
          <div
            role="group"
            aria-label="Filtrer par statut"
            className="grid grid-cols-3 gap-2 md:grid-cols-5"
          >
            {(
              ["all", "published", "changed", "draft", "scheduled"] as const
            ).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                aria-pressed={status === s}
                className={pill(status === s)}
              >
                {s === "all" ? "Tous" : STATUS[s].label} ({counts[s] ?? 0})
              </button>
            ))}
          </div>

          {/* Language: same column width as the status buttons above */}
          <div
            role="group"
            aria-label="Filtrer par langue"
            className="grid grid-cols-3 gap-2 md:w-[calc((100%_-_2rem)/5*3_+_1rem)]"
          >
            {(["all", "fr", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={pill(lang === l)}
              >
                {l === "all" ? "Toutes les langues" : l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {editing && (
        <QuickEditDialog
          key={editing.id}
          post={editing}
          onClose={() => setEditing(null)}
          onDone={(r) => {
            setResult(r);
            setEditing(null);
          }}
        />
      )}

      <div className="mt-6">
        {rows.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-12 text-center text-stone-500">
            Aucun article ne correspond.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {rows.map((p) => {
              const busy = busyId === p.id;
              const confirming = confirmId === p.id;
              return (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-4xl border border-stone-200 bg-white p-5 shadow-md transition hover:shadow"
                >
                  <div className="flex min-w-0 flex-2 items-center gap-4">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt=""
                        loading="lazy"
                        className="h-30 w-40 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <div
                        className="grid h-30 w-40 shrink-0 place-items-center rounded-md bg-stone-100 text-stone-300"
                        aria-hidden="true"
                      >
                        <ImageOff className="h-5 w-5" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-block whitespace-nowrap rounded-2xl px-4 py-1 text-[12px] font-medium ${STATUS[p.status].cls}`}
                        >
                          {STATUS[p.status].label}
                        </span>
                        <span className="rounded-md bg-stone-100 px-2 py-0.5 text-md font-semibold text-stone-500">
                          {p.language?.toUpperCase() ?? "—"}
                        </span>
                        <span className="text-[12px] text-stone-400">
                          • Modifié : {p.updatedLabel}
                        </span>
                        {busy && (
                          <Loader2
                            className="ml-2 h-6 w-6 animate-spin text-stone-400"
                            aria-label="En cours"
                          />
                        )}
                      </div>

                      <h3 className="text-base font-semibold leading-snug text-stone-900">
                        {p.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-stone-600">
                        <span>
                          <strong className="font-medium text-stone-500">
                            Catégorie :
                          </strong>{" "}
                          {p.category ?? "—"}
                        </span>
                        <span>
                          <strong className="font-medium text-stone-500">
                            Auteurs :
                          </strong>{" "}
                          {p.authors.join(", ") || "—"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 border-t border-stone-100 pt-3 sm:border-t-0 sm:pt-0">
                    {/* Editor links */}
                    <div className="flex flex-nowrap items-center gap-2">
                      <a
                        href={editUrl(p.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkBtn} ${tone.neutral}`}
                      >
                        <Pencil className="h-6 w-6 shrink-0" />
                        <span>Éditeur complet</span>
                      </a>

                      {p.hasPublished && p.slug && p.language && (
                        <a
                          href={`/${p.language}/blog/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkBtn} ${tone.neutral}`}
                          title="Voir en ligne"
                        >
                          <SquareArrowOutUpRight className="h-6 w-6 shrink-0" />
                          <span>Voir</span>
                        </a>
                      )}
                    </div>

                    {/* Editable actions */}
                    <div className="grid grid-cols-4 gap-2!">
                      {confirming ? (
                        <>
                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => run(p.id, deletePost)}
                            className={`${textBtn} ${tone.dangerSolid}`}
                          >
                            Confirmer
                          </button>

                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => setConfirmId(null)}
                            className={`${textBtn} ${tone.neutral}`}
                          >
                            Annuler
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => setEditing(p)}
                            className={`${iconBtn} ${tone.neutral}`}
                            title="Édition rapide"
                            aria-label="Édition rapide"
                          >
                            <PencilLine className="size-6" />
                          </button>

                          {p.hasDraft && (
                            <button
                              type="button"
                              disabled={pending}
                              onClick={() => run(p.id, publishPost)}
                              className={`${iconBtn} ${tone.primary}`}
                              title="Publier"
                              aria-label="Publier"
                            >
                              <Upload className="size-6" />
                            </button>
                          )}

                          {p.hasPublished && (
                            <button
                              type="button"
                              disabled={pending}
                              onClick={() => run(p.id, unpublishPost)}
                              className={`${iconBtn} ${tone.neutral}`}
                              title="Dépublier"
                              aria-label="Dépublier"
                            >
                              <EyeOff className="size-6" />
                            </button>
                          )}

                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => setConfirmId(p.id)}
                            className={`${iconBtn} ${tone.danger}`}
                            title="Supprimer"
                            aria-label="Supprimer"
                          >
                            <Trash2 className="size-6" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
