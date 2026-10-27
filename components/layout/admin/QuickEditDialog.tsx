"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { updatePost } from "@/app/admin/actions";
import type { ActionResult, AdminPost } from "@/lib/admin/types";

const label = "block text-[13px] font-medium text-stone-700 mb-3";

export default function QuickEditDialog({
  post,
  onClose,
  onDone,
}: {
  post: AdminPost;
  onClose: () => void;
  onDone: (result: ActionResult) => void;
}) {
  const [excerpt, setExcerpt] = useState(post.excerpt ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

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
    // Controlled: the parent mounts this component when a post is being edited,
    // so the dialog must start open. Closing (Esc, X, overlay, Annuler) calls onClose.
    <Dialog open onOpenChange={(open) => !open && !pending && onClose()}>
      <DialogContent className="sm:max-w-lg md:max-w-6xl">
        <DialogHeader className="mt-10">
          <DialogTitle>Édition rapide</DialogTitle>
          <DialogDescription>
            Le slug (URL) ne change pas. Le contenu et les images se modifient
            dans l’éditeur complet.
          </DialogDescription>
        </DialogHeader>

        {/* One form around the fields AND the footer buttons, so "Enregistrer" submits it */}
        <form onSubmit={submit} className="space-y-4">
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
              className="mt-1.5 h-10 text-2xl!"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="qe-excerpt" className={label}>
                Résumé
              </label>
              <span
                className={`text-xl ${lengthOk ? "text-stone-400" : "text-red-600"}`}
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
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white text-gray-700! px-3 py-2 text-sm outline-none focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-700/20"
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
                className="mt-1.5 h-10 text-[14px]!"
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
                className="mt-1.5 h-10 text-[14px]!"
              />
            </div>
          </div>

          <label className="flex items-center! justify-center! gap-5! text-[12px] text-stone-700">
            <input
              type="checkbox"
              name="publishNow"
              defaultChecked={post.hasPublished}
              className="h-4 w-4 accent-emerald-900 mr-2!"
            />
            <span>
              Publier immédiatement
              <span className="block text-[11px] text-stone-500">
                Sinon, les modifications sont enregistrées en brouillon et
                l’article en ligne reste inchangé.
              </span>
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          <DialogFooter>
            <div className="grid grid-cols-1 md:grid-cols-2 text-[14px]! gap-4">
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={pending}
                    className="py-4 px-6 border-red-800! text-red-800! hover:bg-red-50!"
                  >
                    Annuler
                  </Button>
                }
              />
              <Button
                type="submit"
                disabled={pending}
                className="bg-emerald-950! text-amber-50! hover:bg-emerald-900! py-4 px-6"
              >
                {pending ? "Enregistrement…" : "Enregistrer"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
