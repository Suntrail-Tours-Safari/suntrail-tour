import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function FeuileDeRoute() {
  const data = [
    {
      title: "Maintenant - T3 2026",
      content: (
        <article className="group border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8">
          <span className="inline-flex bg-[#173A33] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F0C36A]">
            Priorite actuelle
          </span>
          <h6 className="mt-5 text-2xl font-bold uppercase leading-snug text-[#173A33]">
            Certification Partenaire Travelife
          </h6>
          <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">
            Finalisation de toute la documentation liee au statut de Partenaire
            Travelife, y compris la signature des guides, les accords avec les
            partenaires d'hebergement et la publication de nos engagements sur
            le site.
          </p>
        </article>
      ),
    },
    {
      title: "T4 2026",
      content: (
        <article className="group border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8">
          <span className="inline-flex bg-[#F7F3EA] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#BA6827]">
            Mesure d'impact
          </span>
          <h6 className="mt-5 text-2xl font-bold uppercase leading-snug text-[#173A33]">
            Referentiel GES & systeme de suivi
          </h6>
          <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">
            Debut de la mesure formelle des emissions de gaz a effet de serre
            liees aux activites de bureau et aux deplacements du personnel, avec
            un cadre de suivi Travelife mis en place apres la haute saison.
          </p>
        </article>
      ),
    },
    {
      title: "2027",
      content: (
        <article className="group border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8">
          <span className="inline-flex bg-[#F7F3EA] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#BA6827]">
            Transition locale
          </span>
          <h6 className="mt-5 text-2xl font-bold uppercase leading-snug text-[#173A33]">
            Energie solaire & fondation RSE
          </h6>
          <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">
            Installation de panneaux solaires pour les besoins energetiques du
            bureau et lancement d'une fondation RSE permettant aux voyageurs et
            partenaires de contribuer aux initiatives locales.
          </p>
        </article>
      ),
    },
    {
      title: "En continu",
      content: (
        <article className="group border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8">
          <span className="inline-flex bg-[#F7F3EA] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#BA6827]">
            Amelioration continue
          </span>
          <h6 className="mt-5 text-2xl font-bold uppercase leading-snug text-[#173A33]">
            Parties prenantes & formation
          </h6>
          <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">
            Formation environnementale trimestrielle pour l'equipe, revues
            annuelles de durabilite pour les partenaires et participation aux
            forums regionaux de tourisme responsable.
          </p>
        </article>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
