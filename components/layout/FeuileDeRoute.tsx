import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { getTranslations } from "next-intl/server";

type RoadmapItem = {
  title: string;
  badge: string;
  heading: string;
  text: string;
};

export async function FeuileDeRoute() {
  const t = await getTranslations("Engagement");
  const roadmap = t.raw("roadmap") as RoadmapItem[];
  const data = roadmap.map((item, index) => ({
    title: item.title,
    content: (
      <article className="group border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8">
        <span
          className={`inline-flex px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
            index === 0
              ? "bg-[#173A33] text-[#F0C36A]"
              : "bg-[#F7F3EA] text-[#BA6827]"
          }`}
        >
          {item.badge}
        </span>
        <h6 className="mt-5 text-2xl font-bold uppercase leading-snug text-[#173A33]">
          {item.heading}
        </h6>
        <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">{item.text}</p>
      </article>
    ),
  }));

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
