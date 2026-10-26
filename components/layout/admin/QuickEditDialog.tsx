"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { updatePost } from "@/app/admin/actions";
import type { ActionResult, AdminPost } from "@/lib/admin/types";

const label = "block text-sm font-medium text-stone-700";

export default function QuickEditDialog({
  post,
  onClose,
  onDone,
}: {
  post: AdminPost;
  onClose: () => void;
  onDone: (result: ActionResult) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [excerpt, setExcerpt] = useState(post.excerpt ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const length = excerpt.trim().length;
  const lengthOk = length >= 60 && length <= 200;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError(null);
    start(async () => {
      const result = await updatePost(
        post.id,
        {
          title: String(f.get("title") ?? ""),
          excerpt: String(f.get("excerpt") ?? ""),
          destination: String(f.get("destination") ?? ""),
          publishedAt: String(f.get("publishedAt") ?? ""),
        },
        f.get("publishNow") === "on",
      );
      if (result.ok) onDone(result);
      else setError(result.message);
    });
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()} // click on the backdrop
      aria-labelledby="quick-edit-title"
      className="m-auto w-full max-w-7xl rounded-2xl border border-stone-200 bg-white p-0 shadow-xl backdrop:bg-black/40"
    >
      <form onSubmit={submit} className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="quick-edit-title"
              className="font-serif text-xl text-stone-900"
            >
              Édition rapide
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              Le slug (URL) ne change pas. Le contenu et les images se modifient
              dans l’éditeur complet.
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Fermer"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-stone-500 hover:bg-stone-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="qe-title" className={label}>
              Titre
            </label>
            <Input
              id="qe-title"
              name="title"
              defaultValue={post.title}
              required
              maxLength={110}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="qe-excerpt" className={label}>
                Résumé
              </label>
              <span
                className={`text-xs ${lengthOk ? "text-stone-400" : "text-red-600"}`}
                aria-live="polite"
              >
                {length}/200 (60 minimum)
              </span>
            </div>
            <textarea
              id="qe-excerpt"
              name="excerpt"
              rows={4}
              required
              maxLength={200}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-700/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qe-destination" className={label}>
                Destination
              </label>
              <Input
                id="qe-destination"
                name="destination"
                defaultValue={post.destination ?? ""}
                maxLength={40}
                placeholder="Ex. : Botswana"
                className="mt-1.5 h-10"
              />
            </div>
            <div>
              <label htmlFor="qe-date" className={label}>
                Date de publication
              </label>
              <Input
                id="qe-date"
                name="publishedAt"
                type="datetime-local"
                defaultValue={post.publishedAtLocal}
                required
                className="mt-1.5 h-10"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-sm text-stone-700">
            <input
              type="checkbox"
              name="publishNow"
              defaultChecked={post.hasPublished}
              className="mt-0.5 h-4 w-4 accent-emerald-900"
            />
            <span>
              Publier immédiatement
              <span className="block text-xs text-stone-500">
                Sinon, les modifications sont enregistrées en brouillon et
                l’article en ligne reste inchangé.
              </span>
            </span>
          </label>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="h-10 rounded-full border border-stone-300 px-5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={pending}
            className="h-10 rounded-full bg-emerald-950 px-6 text-sm font-semibold text-amber-50 transition hover:bg-emerald-900 disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
