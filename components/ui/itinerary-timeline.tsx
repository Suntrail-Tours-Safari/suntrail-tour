"use client";

import { MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export type ItineraryTimelineItem = {
  day: number | string;
  location: string;
  desc: string;
  activities: string[];
  distance?: string;
};

export function ItineraryTimeline({
  items,
}: {
  items: ItineraryTimelineItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full font-sans dark:bg-neutral-950 md:px-10"
      ref={containerRef}
    >
      <div ref={ref} className="relative">
        {items.map((step, index) => {
          const title = `Jour ${step.day}`;

          return (
            <div
              key={`${step.day}-${step.location}`}
              className="flex justify-start pt-8 sm:pt-10 md:gap-0 md:pt-16"
            >
              <div className="sticky top-32 z-40 flex w-12 shrink-0 flex-col items-center self-start md:top-40 md:w-[72px] md:flex-row lg:w-[88px]">
                <div
                  className={`absolute left-3 flex h-10 w-10 items-center justify-center rounded-full shadow-sm md:left-3 ${
                    index === 0 ? "bg-[#173A33]" : "bg-white dark:bg-black"
                  }`}
                >
                  <div
                    className={`h-4 w-4 rounded-full border p-2 ${
                      index === 0
                        ? "border-[#F0C36A] bg-[#F0C36A]"
                        : "border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800"
                    }`}
                  />
                </div>
              </div>

              <div className="relative min-w-0 flex-1 pl-2 pr-0 sm:pr-4">
                <article className="group border border-black/10 bg-white px-4 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 sm:px-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    {/* <span className="inline-flex bg-[#173A33] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F0C36A]">
                      Etape {index + 1}
                    </span> */}
                    <span className="text-xl font-bold leading-snug text-[#173A33]/35 dark:text-neutral-500 sm:text-2xl">
                      {title}
                    </span>
                    {step.distance ? (
                      <span className="flex w-full items-center gap-1 text-sm font-medium text-stone-400 sm:ml-auto sm:w-auto sm:text-base">
                        <MapPin className="size-4 sm:size-5" />
                        {step.distance}
                      </span>
                    ) : null}
                  </div>

                  <span className="mt-2 block text-xl font-bold uppercase leading-snug text-[#173A33] sm:text-2xl">
                    {step.location}
                  </span>
                  <p className="mt-4 max-w-3xl leading-7 text-[#5F6A66]">
                    {step.desc}
                  </p>

                  {step.activities.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {step.activities.map((activity) => (
                        <li
                          key={activity}
                          className="bg-[#F7F3EA] px-3 py-1.5 text-[13px] font-medium text-[#BA6827]"
                        >
                          {activity}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </div>
            </div>
          );
        })}

        <div
          style={{
            height: height + "px",
          }}
          className="absolute left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-[#173A33]/15 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] dark:via-neutral-700 md:left-8"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-[#BA6827] from-[0%] via-[#F0C36A] via-[10%] to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
