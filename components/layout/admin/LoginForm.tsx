"use client";

import { useActionState, useState } from "react";
import {
  ArrowBigLeft,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { login, type LoginState } from "@/app/admin/actions";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import Image from "next/image";
import Link from "next/link";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, {} as LoginState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="w-full !max-w-4xl overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-[0_28px_80px_-36px_rgba(27,36,32,0.35)]">
      <div className="h-1.5 bg-gradient-to-r from-[#2f6e62] via-[#d99a58] to-[#e7c99c]" />

      <div className="px-7 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-10">
        <div className="mb-8 flex justify-between items-center gap-3">
          <div className="">
            <Link
              href="/"
              className="flex gap-2 items-center text-md font-semibold tracking-wide text-[#1b2420]"
            >
              <ArrowLeft className="w-6 h-6" />
              Back
            </Link>
          </div>

          <Image
            src="/assets/images/logo/logo.png"
            alt="Suntrail Tours & Safaris"
            width={200}
            height={200}
            className="h-auto w-36 md:w-48"
          />
        </div>

        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a612f]">
            Administration éditoriale
          </p>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#1b2420] sm:text-[2.1rem]">
            Heureux de vous revoir
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Connectez-vous pour gérer les articles et le contenu éditorial de
            Suntrail : suivre l’état de chaque article, modifier rapidement un
            titre, un résumé ou une date, puis publier, dépublier ou supprimer.
          </p>
        </div>

        <form action={formAction} className="space-y-5">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-md font-medium text-stone-800"
            >
              Mot de passe
            </label>
            <InputGroup className="h-15 rounded-xl border-stone-300 bg-[#fdfdfc] shadow-sm transition hover:border-stone-400 has-[[data-slot=input-group-control]:focus-visible]:border-[#2f6e62] has-[[data-slot=input-group-control]:focus-visible]:ring-[#2f6e62]/10 has-[[data-slot][aria-invalid=true]]:border-red-400 has-[[data-slot][aria-invalid=true]]:ring-red-400/10">
              <InputGroupAddon align="inline-start" className="pl-3.5">
                <InputGroupText>
                  <LockKeyhole
                    aria-hidden="true"
                    className="size-[18px] text-stone-400 transition-colors group-focus-within/input-group:text-[#2f6e62]"
                    strokeWidth={1.8}
                  />
                </InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                maxLength={100}
                autoComplete="current-password"
                autoFocus
                aria-invalid={Boolean(state.error)}
                aria-describedby={state.error ? "admin-login-error" : undefined}
                placeholder="Saisissez votre mot de passe"
                className="h-full px-2.5 text-sm text-[#1b2420] !placeholder:text-stone-400 !placeholder:text-opacity-60"
              />
              <InputGroupAddon align="inline-end" className="px-3">
                <InputGroupButton
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  aria-pressed={showPassword}
                  className="rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-800 focus-visible:ring-2 focus-visible:ring-[#2f6e62]"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-[18px]" />
                  ) : (
                    <Eye aria-hidden="true" className="size-[18px]" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>

          {state.error && (
            <p
              id="admin-login-error"
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="group flex h-15 w-full items-center justify-center gap-2 rounded-xl !bg-[#1b3b32] px-5 text-sm font-semibold !text-white shadow-[0_8px_18px_-10px_rgba(27,59,50,0.8)] transition hover:bg-[#245346] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2f6e62]/25 disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? "Connexion en cours…" : "Se connecter"}
            {!pending && (
              <ArrowRight
                aria-hidden="true"
                className="size-6 transition-transform group-hover:translate-x-0.5"
              />
            )}
          </button>
        </form>

        <div className="mt-7 flex items-start justify-center gap-3 border-t border-stone-100 pt-5">
          <LockKeyhole
            aria-hidden="true"
            className="mt-0.5 size-8 shrink-0 text-[#2f6e62]"
            strokeWidth={1.8}
          />
          <p className="text-xs leading-5 text-stone-500">
            Accès réservé à l’équipe Suntrail. Votre session est protégée et
            expire après une période d’inactivité.
          </p>
        </div>
      </div>
    </section>
  );
}
