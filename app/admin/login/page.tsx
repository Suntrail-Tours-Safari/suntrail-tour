import { redirect } from "next/navigation";
import LoginForm from "@/components/layout/admin/LoginForm";
import { isAdmin } from "@/lib/admin/auth";

export default async function page() {
  if (await isAdmin()) redirect("/admin/dashboard");
  return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#f5f3ed] px-5 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 -top-48 size-[32rem] rounded-full bg-[#d9e5db]/70 blur-3xl" />
        <div className="absolute -bottom-56 -right-36 size-[34rem] rounded-full bg-[#eedfc9]/70 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(#6e746b_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      </div>
      <div className="relative z-10 w-full max-w-4xl">
        <LoginForm />
        <p className="mt-6 text-center text-xs tracking-wide text-stone-500">
          © {new Date().getFullYear()} Suntrail Tours &amp; Safaris
        </p>
      </div>
    </main>
  );
}
