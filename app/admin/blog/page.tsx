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
import Image from "next/image";
import Link from "next/link";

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
            <Image
              src="/assets/images/logo/logo.png"
              alt="Suntrail Tours & Safaris"
              width={200}
              height={200}
              className="h-auto w-36 md:w-48"
            />

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Link
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-12 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-md font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 sm:inline-flex"
              >
                <SquareArrowOutUpRight className="h-6 w-6" />
                Sanity Studio
              </Link>

              <form action={logout}>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 text-sm font-medium text-stone-600 transition !hover:border-red-200 !hover:bg-red-50 !hover:text-red-700 sm:px-4"
                >
                  <LogOut className="h-6 w-6" />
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
          <div className="mb-8 flex items-center gap-2 text-md text-stone-500">
            <LayoutDashboard className="h-8 w-8" />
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-emerald-900/[0.04] px-3 py-1.5 text-[12px] font-semibold text-emerald-900">
                <span className="h-3 w-3 rounded-full bg-emerald-700" />
                Espace éditorial
              </div>

              <h1 className="font-serif text-3xl font-medium tracking-tight text-stone-950 sm:text-4xl lg:text-[42px]">
                Gestion du blog
              </h1>

              <p className="!-mt-11 !max-w-2xl !text-[12px] leading-6 text-stone-500 sm:text-base">
                Gérez vos articles, organisez votre contenu et faites découvrir
                les destinations Suntrail à travers vos publications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-md font-semibold text-stone-700 shadow-sm transition hover:border-stone-300 hover:bg-stone-50"
              >
                Ouvrir le Studio
                <ArrowUpRight className="h-8 w-8" />
              </a>

              <a
                href={`${STUDIO_URL}/intent/create/template=post;type=post/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 text-md font-semibold text-white shadow-sm transition hover:bg-emerald-900 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
              >
                <Plus className="h-8 w-8" />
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
                    <p className="mt-3 !text-6xl font-semibold tracking-tight text-stone-950">
                      {posts.length}
                    </p>
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900">
                    <FileText className="h-15 w-15" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
                  <span className="text-[12px] font-medium text-stone-500">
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
                    <p className="mt-3 !text-6xl font-semibold tracking-tight text-stone-950">
                      02
                    </p>
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                    <Globe2 className="h-15 w-15" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2 py-1 text-md font-medium text-stone-600">
                    FR
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2 py-1 text-md font-medium text-stone-600">
                    EN
                  </span>
                  <span className="text-[12px] text-stone-500">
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
                    <p className="mt-3 !text-2xl font-semibold tracking-tight text-stone-950">
                      Sanity Studio
                    </p>
                  </div>

                  <div className="flex h-20  w-20 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
                    <LayoutDashboard className="h-15 w-15" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-5 border-t border-stone-100 pt-4">
                  <a
                    href={STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 !text-[12px] font-semibold text-emerald-900 transition hover:text-emerald-700"
                  >
                    Accéder au gestionnaire
                    <ArrowUpRight className="h-5 w-5" />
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

              <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-stone-50 px-3 py-3 text-md font-medium text-stone-600 ring-1 ring-inset ring-stone-200">
                <FileText className="h-10 w-10" />
                {posts.length} article{posts.length !== 1 ? "s" : ""}
              </div>
            </div>

            <div className="p-4 sm:p-7">
              <PostsManager posts={posts} studioUrl={STUDIO_URL} />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8">
          <div className="container">
            <div className="flex! flex-row! flex-wrap!  justify-between! gap-x-4! gap-y-1! border-t border-stone-200/80 pt-5 text-xs leading-5 text-stone-400">
              <p className="m-0! w-auto! p-0!">
                © {new Date().getFullYear()} Suntrail Tours &amp; Safari. Tous
                droits réservés.
              </p>
              <p className="m-0! w-auto! p-0!">Administration éditoriale</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
