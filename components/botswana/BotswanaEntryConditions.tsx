import {
  Plane,
  Users,
  Syringe,
  ShieldCheck,
  Wallet,
  Car,
  SunMedium,
} from "lucide-react";

const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: "Les ressortissants de l'UE entrent au Botswana sans visa pour des séjours touristiques jusqu'à 90 jours. Le passeport doit être valide au minimum 6 mois après la date d'entrée et disposer d'au moins deux pages vierges.",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Aucune vaccination obligatoire depuis l'Europe, sauf fièvre jaune si vous arrivez d'un pays endémique. Un traitement antipaludéen est fortement conseillé pour l'Okavango, Chobe et le Caprivi.",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Une assurance multirisques incluant le rapatriement médical est fortement recommandée, surtout pour les safaris, mokoro, randonnées et vols charter vers les camps isolés.",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "La monnaie locale est le Pula botswanais. Les cartes Visa et Mastercard sont acceptées dans les lodges et villes. Le Botswana reste une destination haut de gamme.",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "La conduite se fait à gauche. Un 4x4 est indispensable hors des villes. Plusieurs lodges de l'Okavango sont accessibles uniquement en avion charter depuis Maun.",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "De mai à octobre, la saison sèche est idéale pour les safaris. De novembre à avril, la saison verte offre paysages luxuriants, oiseaux migrateurs et lumières exceptionnelles.",
  },
];

export function BotswanaEntryConditions() {
  return (
    <section className="relative overflow-hidden bg-[#0F120C] py-24 text-white lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(186,104,39,0.35),transparent_35%),linear-gradient(180deg,rgba(15,18,12,0.92),rgba(15,18,12,1))]" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#BA6827]/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="container relative mx-auto px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#BA6827]/20 ring-1 ring-[#BA6827]/40">
            <Plane className="h-7 w-7 text-[#E4A15E]" />
          </div>

          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#E4A15E]">
            Avant de partir
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Conditions d'entrée au Botswana
          </h2>

          <p className="mt-5 text-base leading-8 text-white/70 md:text-lg">
            Tout ce qu'il faut savoir pour préparer votre voyage en toute
            sérénité, des formalités d’entrée aux conseils santé, budget et
            transferts.
          </p>
        </div>

        {/* Content Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {entryConditions.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#BA6827]/50 hover:bg-white/[0.07]"
            >
              <div className="absolute right-6 top-6 text-6xl font-black text-white/[0.03]">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#BA6827]/15 text-[#E4A15E] ring-1 ring-[#BA6827]/30 transition group-hover:bg-[#BA6827] group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </div>

              <h3 className="text-xl font-semibold">{item.title}</h3>

              <p className="mt-4 text-sm leading-7 text-white/65">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Footer */}
        <div className="mt-12 rounded-3xl border border-[#BA6827]/30 bg-[#BA6827]/10 p-6 text-center backdrop-blur md:p-8">
          <p className="text-sm leading-7 text-white/75 md:text-base">
            Conseil voyage : pour les safaris dans l’Okavango, Chobe ou les
            réserves reculées, privilégiez une organisation complète avec
            transferts, assurance adaptée et accompagnement local.
          </p>
        </div>
      </div>
    </section>
  );
}
