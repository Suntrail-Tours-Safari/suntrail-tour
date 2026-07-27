"use client";

import { ChevronDown, MapPin } from "lucide-react";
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
          const day = `J${step.day}`;

          return (
            <div
              key={`${step.day}-${step.location}`}
              className="flex justify-start pt-1.5 sm:pt-2 md:gap-0 md:pt-2.5"
            >
              <div className="sticky top-32 z-40 flex w-12 shrink-0 flex-col items-center self-start md:top-40 md:w-[72px] md:flex-row lg:w-[88px]">
                <div className="absolute bg-[#BA6827] text-white left-3 flex h-10 w-10 items-center justify-center rounded-full shadow-sm md:left-3 p-4">
                  {day}
                </div>
              </div>

              <div className="relative min-w-0 flex-1 pr-0 sm:pr-4">
                <details className="group rounded-3xl border border-black/10 bg-white px-4 py-2.5 transition-all duration-300 open:border-[#BA6827]/40 open:shadow-xs open:shadow-[#BA6827]/50 hover:border-[#BA6827]/40 sm:px-5 md:p-4">
                  <summary className="flex cursor-pointer list-none items-center gap-3 marker:content-none [&::-webkit-details-marker]:hidden">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="!text-2xl font-bold leading-snug text-[#BA6827]/75 dark:text-neutral-500 sm:text-2xl">
                          {title}
                        </span>
                        {step.distance ? (
                          <span className="flex w-full items-center gap-1 text-sm font-medium text-stone-400 sm:ml-auto sm:w-auto sm:text-base">
                            <MapPin className="size-4 sm:size-5" />
                            {step.distance}
                          </span>
                        ) : null}
                      </div>
                      <span className="mt-2 block !text-[2.2rem] font-bold uppercase leading-snug text-[#BA6827] sm:text-2xl">
                        {step.location}
                      </span>
                    </div>
                    <ChevronDown className="size-5 shrink-0 text-[#BA6827] transition-transform duration-300 group-open:rotate-180" />
                  </summary>

                  <div className="pt-4">
                    <p className="max-w-3xl leading-7 text-[#5F6A66]">
                      {step.desc}
                    </p>

                    {step.activities.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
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
                  </div>
                </details>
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
