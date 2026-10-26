import { redirect } from "next/navigation";
import {
  ArrowUpRight,
  FileText,
  Globe2,
  LayoutDashboard,
  LogOut,
  Plus,
  SquareArrowOutUpRight,
} from "lucide-react";

import { logout } from "@/app/admin/actions";
import PostsManager from "@/components/layout/admin/PostsManager";
import { isAdmin } from "@/lib/admin/auth";
import { listAdminPosts } from "@/lib/admin/posts";

export const dynamic = "force-dynamic";

const STUDIO_URL = process.env.NEXT_PUBLIC_STUDIO_URL ?? "/studio";

export default async function AdminDashboard() {
  if (!(await isAdmin())) redirect("/admin/login");

  const posts = await listAdminPosts();

  return (
    <main className="min-h-screen bg-[#FBF9F4] text-stone-900">
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-xl">
        <div className="container">
          <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <a
              href="/admin"
              className="group flex min-w-0 items-center gap-3"
              aria-label="Suntrail, tableau de bord"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-950 text-amber-100 shadow-sm">
                <Globe2 className="h-5 w-5" strokeWidth={1.7} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-tight text-stone-900">
                  Suntrail
                </p>
                <p className="text-[11px] font-medium tracking-wide text-stone-500">
                  ESPACE D’ADMINISTRATION
                </p>
              </div>
            </a>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 sm:inline-flex"
              >
                <SquareArrowOutUpRight className="h-4 w-4" />
                Sanity Studio
              </a>

              <form action={logout}>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 text-sm font-medium text-stone-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 sm:px-4"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Déconnexion</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard content */}
      <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="container">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center gap-2 text-sm text-stone-500">
            <LayoutDashboard className="h-4 w-4" />
            <span>Administration</span>
            <span className="text-stone-300">/</span>
            <span className="font-medium text-emerald-900">
              Gestion du blog
            </span>
          </div>
        </div>

        {/* Page heading */}
        <section className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="container">
            <div className="max-w-4xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-emerald-900/[0.04] px-3 py-1.5 text-xs font-semibold text-emerald-900">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                Espace éditorial
              </div>

              <h1 className="font-serif text-3xl font-medium tracking-tight text-stone-950 sm:text-4xl lg:text-[42px]">
                Gestion du blog
              </h1>

              <p className="mt-3 !max-w-2xl !text-base leading-6 text-stone-500 sm:text-base">
                Gérez vos articles, organisez votre contenu et faites découvrir
                les destinations Suntrail à travers vos publications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 shadow-sm transition hover:border-stone-300 hover:bg-stone-50"
              >
                Ouvrir le Studio
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`${STUDIO_URL}/intent/create/template=post;type=post/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
              >
                <Plus className="h-4 w-4" />
                Nouvel article
              </a>
            </div>
          </div>
        </section>

        {/* Overview statistics */}
        <section aria-label="Vue d’ensemble du blog" className="mb-9">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="group rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-stone-500">
                      Articles enregistrés
                    </p>
                    <p className="mt-3 !text-3xl font-semibold tracking-tight text-stone-950">
                      {posts.length}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900">
                    <FileText className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
                  <span className="text-xs font-medium text-stone-500">
                    Toutes langues confondues
                  </span>
                </div>
              </div>

              <div className="group rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-stone-500">
                      Langues du site
                    </p>
                    <p className="mt-3 !text-3xl font-semibold tracking-tight text-stone-950">
                      02
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                    <Globe2 className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
                    FR
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
                    EN
                  </span>
                  <span className="text-xs text-stone-500">
                    Français et anglais
                  </span>
                </div>
              </div>

              <div className="group rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md sm:col-span-2 sm:p-6 xl:col-span-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-stone-500">
                      Gestion du contenu
                    </p>
                    <p className="mt-3 !text-xl font-semibold tracking-tight text-stone-950">
                      Sanity Studio
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
                    <LayoutDashboard className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 border-t border-stone-100 pt-4">
                  <a
                    href={STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 transition hover:text-emerald-700"
                  >
                    Accéder au gestionnaire
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Posts management */}
        <section className="overflow-hidden ">
          <div className="container">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-100 px-5 py-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                  Vos publications
                </h2>
                <p className="mt-1 text-sm text-stone-500">
                  Consultez et gérez les articles de votre blog.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-stone-50 px-3 py-2 text-xs font-medium text-stone-600 ring-1 ring-inset ring-stone-200">
                <FileText className="h-3.5 w-3.5" />
                {posts.length} article{posts.length !== 1 ? "s" : ""}
              </div>
            </div>

            <div className="p-4 sm:p-7">
              <PostsManager posts={posts} studioUrl={STUDIO_URL} />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 ">
          <div className="container">
            <div className="flex flex-col items-center justify-between gap-2 border-t border-stone-200/80 pt-5 text-xs text-stone-400 sm:flex-row">
              <p>
                © {new Date().getFullYear()} Suntrail. Tous droits réservés.
              </p>
              <p>Administration éditoriale</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
