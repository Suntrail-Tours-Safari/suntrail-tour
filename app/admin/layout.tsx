import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administration | Suntrail",
  robots: { index: false, follow: false },
};

// If your <html> tag only exists in app/[locale]/layout.tsx, wrap this in
// <html lang="fr"><body>…</body></html> and import your global CSS here.
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">{children}</div>
  );
}
