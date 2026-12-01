"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import {
  endSession,
  isAdmin,
  passwordMatches,
  startSession,
} from "@/lib/admin/auth";
import { writeClient } from "@/lib/admin/sanity-write";
import { localInputToIso } from "@/lib/admin/time";
import type { ActionResult } from "@/lib/admin/types";

export interface LoginState {
  error?: string;
}

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slows down guessing
    return { error: "Mot de passe incorrect." };
  }
  await startSession();
  redirect("/admin/dashboard");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const FIELD_LABELS: Record<string, string> = {
  title: "titre",
  excerpt: "résumé",
  language: "langue",
  publishedAt: "date de publication",
  body: "contenu",
};

// Studio validates before publishing; this custom publish must do the essentials itself.
function missingFields(doc: Record<string, any>) {
  const missing = Object.keys(FIELD_LABELS)
    .filter((k) => !doc[k] || (Array.isArray(doc[k]) && !doc[k].length))
    .map((k) => FIELD_LABELS[k]);
  if (!doc.slug?.current) missing.push("slug");
  if (!doc.category?._ref) missing.push("catégorie");
  if (!doc.authors?.length) missing.push("auteur");
  return missing;
}

const stripSystem = ({
  _rev,
  _updatedAt,
  _createdAt,
  ...rest
}: Record<string, any>) => rest;

function refresh() {
  revalidatePath("/admin/blog");
  revalidatePath("/[locale]/blog", "page");
  revalidatePath("/[locale]/blog/[slug]", "page");
}

async function guard(): Promise<ActionResult | null> {
  return (await isAdmin())
    ? null
    : { ok: false, message: "Session expirée. Reconnectez-vous." };
}

// Moves the draft over the published document (what Studio's Publish button does)
async function publishDraft(id: string): Promise<ActionResult> {
  const draft = await writeClient.getDocument(`drafts.${id}`);
  if (!draft) return { ok: false, message: "Aucune modification à publier." };

  const missing = missingFields(draft);
  if (missing.length) {
    return {
      ok: false,
      message: `Impossible de publier. Champs manquants : ${missing.join(", ")}.`,
    };
  }

  await writeClient
    .transaction()
    .createOrReplace({ ...stripSystem(draft), _id: id } as any)
    .delete(`drafts.${id}`)
    .commit();

  refresh();
  return { ok: true, message: "Article publié." };
}

export async function publishPost(id: string): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  try {
    return await publishDraft(id);
  } catch {
    return { ok: false, message: "La publication a échoué. Réessayez." };
  }
}

export interface QuickEditInput {
  title: string;
  excerpt: string;
  destination: string;
  publishedAt: string; // datetime-local value, Namibian time
}

// Quick edit of the main fields. Changes go to the draft (like Studio),
// and are published right away only if publishNow is true. The slug never changes.
export async function updatePost(
  id: string,
  input: QuickEditInput,
  publishNow: boolean,
): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const title = input.title.trim();
  const excerpt = input.excerpt.trim();
  const destination = input.destination.trim();
  const publishedAt = localInputToIso(input.publishedAt);

  if (!title || title.length > 110)
    return {
      ok: false,
      message: "Le titre est obligatoire (110 caractères maximum).",
    };
  if (excerpt.length < 60 || excerpt.length > 200) {
    return {
      ok: false,
      message: `Le résumé doit faire entre 60 et 200 caractères (actuellement ${excerpt.length}).`,
    };
  }
  if (destination.length > 40)
    return {
      ok: false,
      message: "La destination est limitée à 40 caractères.",
    };
  if (!publishedAt)
    return { ok: false, message: "La date de publication n’est pas valide." };

  try {
    const draftId = `drafts.${id}`;
    const draft = await writeClient.getDocument(draftId);
    const base = draft ?? (await writeClient.getDocument(id));
    if (!base) return { ok: false, message: "Article introuvable." };

    const tx = writeClient.transaction();
    if (!draft)
      tx.createIfNotExists({ ...stripSystem(base), _id: draftId } as any);
    tx.patch(draftId, (p) => {
      p.set({ title, excerpt, publishedAt });
      return destination ? p.set({ destination }) : p.unset(["destination"]);
    });
    await tx.commit();

    if (publishNow) return await publishDraft(id);

    refresh();
    return {
      ok: true,
      message:
        "Modifications enregistrées en brouillon. Cliquez sur Publier pour les mettre en ligne.",
    };
  } catch {
    return { ok: false, message: "L’enregistrement a échoué. Réessayez." };
  }
}

export async function unpublishPost(id: string): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  try {
    const published = await writeClient.getDocument(id);
    if (!published)
      return { ok: false, message: "Cet article n’est pas publié." };

    const tx = writeClient.transaction();
    // keep the content as a draft so nothing is lost
    tx.createIfNotExists({
      ...stripSystem(published),
      _id: `drafts.${id}`,
    } as any);
    tx.delete(id);
    await tx.commit();

    refresh();
    return {
      ok: true,
      message: "Article dépublié. Il reste disponible en brouillon.",
    };
  } catch {
    return { ok: false, message: "La dépublication a échoué. Réessayez." };
  }
}

export async function deletePost(id: string): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  try {
    await writeClient.transaction().delete(id).delete(`drafts.${id}`).commit();
    refresh();
    return { ok: true, message: "Article supprimé." };
  } catch (e: any) {
    const referenced = /referenced|reference/i.test(String(e?.message));
    return {
      ok: false,
      message: referenced
        ? "Suppression impossible : cet article est utilisé par un autre contenu (par exemple dans les articles liés). Retirez ce lien d’abord."
        : "La suppression a échoué. Réessayez.",
    };
  }
}
