// "use client";

// import {
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   MapPin,
//   X,
//   ZoomIn,
// } from "lucide-react";
// import { motion, useScroll, useTransform } from "motion/react";
// import Image, { type StaticImageData } from "next/image";
// import React, { useCallback, useEffect, useRef, useState } from "react";

// type ItineraryImage = string | StaticImageData;

// export type ItineraryTimelineItem = {
//   day: number | string;
//   location: string;
//   desc: string;
//   activities: string[];
//   distance?: string;
//   images?: ItineraryImage[];
// };

// type LightboxState = {
//   images: ItineraryImage[];
//   location: string;
//   index: number;
// };

// export function ItineraryTimeline({
//   items,
// }: {
//   items: ItineraryTimelineItem[];
// }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [height, setHeight] = useState(0);
//   const [lightbox, setLightbox] = useState<LightboxState | null>(null);

//   useEffect(() => {
//     if (ref.current) {
//       const rect = ref.current.getBoundingClientRect();
//       setHeight(rect.height);
//     }
//   }, [ref]);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 10%", "end 50%"],
//   });

//   const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
//   const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

//   const closeLightbox = useCallback(() => setLightbox(null), []);

//   const showPrev = useCallback(() => {
//     setLightbox((prev) =>
//       prev
//         ? {
//             ...prev,
//             index: (prev.index - 1 + prev.images.length) % prev.images.length,
//           }
//         : prev,
//     );
//   }, []);

//   const showNext = useCallback(() => {
//     setLightbox((prev) =>
//       prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : prev,
//     );
//   }, []);

//   // Keyboard controls while lightbox is open
//   useEffect(() => {
//     if (!lightbox) return;

//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") closeLightbox();
//       if (e.key === "ArrowLeft") showPrev();
//       if (e.key === "ArrowRight") showNext();
//     };

//     window.addEventListener("keydown", onKeyDown);
//     document.body.style.overflow = "hidden";

//     return () => {
//       window.removeEventListener("keydown", onKeyDown);
//       document.body.style.overflow = "";
//     };
//   }, [lightbox, closeLightbox, showPrev, showNext]);

//   return (
//     <div
//       className="w-full font-sans dark:bg-neutral-950 md:px-10"
//       ref={containerRef}
//     >
//       <div ref={ref} className="relative">
//         {items.map((step, index) => {
//           const title = `Jour ${step.day}`;
//           const day = `J${step.day}`;

//           return (
//             <div
//               key={`${step.day}-${step.location}`}
//               className="flex justify-start pt-2 sm:pt-3 md:gap-0 md:pt-2.5"
//             >
//               <div className="sticky top-24 z-40 flex w-14 shrink-0 flex-col items-center self-start sm:w-16 md:top-40 md:w-[104px]">
//                 <div className="absolute left-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#BA6827] p-1 text-xs text-white text-center shadow-sm sm:left-2 sm:h-14 sm:w-14 sm:text-sm md:left-3 md:h-20 md:w-20 md:text-base">
//                   {day}
//                 </div>
//               </div>

//               <div className="relative min-w-0 flex-1 pr-0 sm:pr-8">
//                 {/* details */}
//                 <div className="relative min-w-0 flex-1 pr-0 sm:pr-4">
//                   <details className="group rounded-3xl border border-black/10 bg-white px-4 py-2.5 transition-all duration-300 open:border-[#BA6827]/40 open:shadow-xs open:shadow-[#BA6827]/50 hover:border-[#BA6827]/40 sm:px-5 md:p-4">
//                     <summary className="flex cursor-pointer list-none flex-col marker:content-none [&::-webkit-details-marker]:hidden">
//                       <div className="flex w-full items-center gap-2 sm:gap-3">
//                         <span className="!md:text-2xl font-bold leading-snug text-[#BA6827]/75 dark:text-neutral-500 sm:text-2xl">
//                           {title}
//                         </span>
//                         {step.distance ? (
//                           <span className="flex items-center gap-1 pl-10 text-sm font-medium text-stone-400 sm:text-base">
//                             <MapPin className="size-4 sm:size-5" />
//                             {step.distance}
//                           </span>
//                         ) : null}
//                         <ChevronDown className="ml-auto size-10 shrink-0 text-[#BA6827] transition-transform duration-300 group-open:rotate-180" />
//                       </div>
//                       <span className="mt-2 block !md:text-[1.9rem] font-bold uppercase leading-snug text-[#BA6827] sm:text-2xl">
//                         {step.location}
//                       </span>
//                     </summary>

//                     <div className="pt-4">
//                       <p className="max-w-3xl leading-7 text-[#5F6A66]">
//                         {step.desc}
//                       </p>

//                       {step.activities.length > 0 ? (
//                         <ul className="mt-3 flex flex-wrap gap-1.5">
//                           {step.activities.map((activity) => (
//                             <li
//                               key={activity}
//                               className="bg-[#F7F3EA] px-3 py-1.5 text-[13px] font-medium text-[#BA6827]"
//                             >
//                               {activity}
//                             </li>
//                           ))}
//                         </ul>
//                       ) : null}

//                       {step.images && step.images.length > 0 ? (
//                         <div className="mt-4 grid h-64 grid-cols-2 grid-rows-2 gap-2 sm:h-72 sm:grid-cols-4">
//                           {step.images.slice(0, 4).map((src, imgIndex) => (
//                             <button
//                               key={typeof src === "string" ? src : src.src}
//                               type="button"
//                               onClick={() =>
//                                 setLightbox({
//                                   images: step.images!,
//                                   location: step.location,
//                                   index: imgIndex,
//                                 })
//                               }
//                               className={`group/img relative overflow-hidden rounded-xl bg-[#F7F3EA] ring-1 ring-black/5 transition-all duration-200 hover:ring-2 hover:ring-[#BA6827]/60 ${
//                                 imgIndex === 0
//                                   ? "col-span-2 row-span-2"
//                                   : imgIndex === 1
//                                     ? "col-span-2"
//                                     : "col-span-1"
//                               }`}
//                               aria-label={`Agrandir la photo ${imgIndex + 1} de ${step.location}`}
//                             >
//                               <Image
//                                 src={src}
//                                 alt={`${step.location} – photo ${imgIndex + 1}`}
//                                 fill
//                                 sizes={
//                                   imgIndex === 0
//                                     ? "(min-width: 640px) 50vw, 100vw"
//                                     : "(min-width: 640px) 25vw, 50vw"
//                                 }
//                                 className="object-cover transition-transform duration-500 group-hover/img:scale-105"
//                                 loading="lazy"
//                               />

//                               <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover/img:bg-black/30 group-hover/img:opacity-100">
//                                 <ZoomIn className="size-6 text-white" />
//                               </span>
//                             </button>
//                           ))}
//                         </div>
//                       ) : null}
//                     </div>
//                   </details>
//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         <div
//           style={{
//             height: height + "px",
//           }}
//           className="absolute left-[2.25rem] top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-[#173A33]/15 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] dark:via-neutral-700 sm:left-[2.25rem] md:left-[3.25rem]"
//         >
//           <motion.div
//             style={{
//               height: heightTransform,
//               opacity: opacityTransform,
//             }}
//             className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-[#BA6827] from-[0%] via-[#F0C36A] via-[10%] to-transparent"
//           />
//         </div>
//       </div>

//       {/* Lightbox */}
//       {lightbox ? (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-4 py-8"
//           role="dialog"
//           aria-modal="true"
//           aria-label={`Galerie photo – ${lightbox.location}`}
//           onClick={closeLightbox}
//         >
//           <button
//             type="button"
//             onClick={closeLightbox}
//             className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
//             aria-label="Fermer"
//           >
//             <X className="size-6" />
//           </button>

//           {lightbox.images.length > 1 ? (
//             <>
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   showPrev();
//                 }}
//                 className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
//                 aria-label="Photo précédente"
//               >
//                 <ChevronLeft className="size-6" />
//               </button>
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   showNext();
//                 }}
//                 className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
//                 aria-label="Photo suivante"
//               >
//                 <ChevronRight className="size-6" />
//               </button>
//             </>
//           ) : null}

//           <div
//             className="relative h-[75vh] w-full max-w-4xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <Image
//               src={lightbox.images[lightbox.index]}
//               alt={`${lightbox.location} – photo ${lightbox.index + 1}`}
//               fill
//               sizes="90vw"
//               className="object-contain"
//               priority
//             />
//           </div>

//           {lightbox.images.length > 1 ? (
//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
//               {lightbox.index + 1} / {lightbox.images.length}
//             </div>
//           ) : null}
//         </div>
//       ) : null}
//     </div>
//   );
// }

"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type ItineraryImage = string | StaticImageData;

export type ItineraryTimelineItem = {
  day: number | string;
  location: string;
  desc: string;
  activities: string[];
  distance?: string;
  images?: ItineraryImage[];
};

export function ItineraryTimeline({
  items,
}: {
  items: ItineraryTimelineItem[];
}) {
  const t = useTranslations("Tours");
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
          const title = `${t("day")} ${step.day}`;
          const day = `J${step.day}`;

          return (
            <div
              key={`${step.day}-${step.location}`}
              className="flex justify-start pt-2 sm:pt-3 md:gap-0 md:pt-2.5"
            >
              <div className="sticky top-24 z-40 flex w-14 shrink-0 flex-col items-center self-start sm:w-16 md:top-40 md:w-[104px]">
                <div className="absolute left-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#BA6827] p-1 text-xs text-white text-center shadow-sm sm:left-2 sm:h-14 sm:w-14 sm:text-sm md:left-3 md:h-20 md:w-20 md:text-base">
                  {day}
                </div>
              </div>

              <div className="relative min-w-0 flex-1 pr-0 sm:pr-8">
                {/* details */}
                <div className="relative min-w-0 flex-1 pr-0 sm:pr-4">
                  <details className="group rounded-3xl border border-black/10 bg-white px-4 py-2.5 transition-all duration-300 open:border-[#BA6827]/40 open:shadow-xs open:shadow-[#BA6827]/50 hover:border-[#BA6827]/40 sm:px-5 md:p-4">
                    <summary className="flex cursor-pointer list-none flex-col marker:content-none [&::-webkit-details-marker]:hidden">
                      <div className="flex w-full items-center gap-2 sm:gap-3">
                        <span className="!md:text-2xl font-bold leading-snug text-[#BA6827]/75 dark:text-neutral-500 sm:text-2xl">
                          {title}
                        </span>
                        {step.distance ? (
                          <span className="flex items-center gap-1 pl-10 text-sm font-medium text-stone-400 sm:text-base">
                            <MapPin className="size-4 sm:size-5" />
                            {step.distance}
                          </span>
                        ) : null}
                        <ChevronDown className="ml-auto size-10 shrink-0 text-[#BA6827] transition-transform duration-300 group-open:rotate-180" />
                      </div>
                      <span className="mt-2 block !md:text-[1.9rem] font-bold uppercase leading-snug text-[#BA6827] sm:text-2xl">
                        {step.location}
                      </span>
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

                      {step.images && step.images.length > 0 ? (
                        <div className="mt-4 grid h-64 grid-cols-2 grid-rows-2 gap-2 sm:h-72 sm:grid-cols-4">
                          {step.images.slice(0, 4).map((src, imgIndex) => (
                            <div
                              key={typeof src === "string" ? src : src.src}
                              className={`relative overflow-hidden rounded-xl bg-[#F7F3EA] ring-1 ring-black/5 ${
                                imgIndex === 0
                                  ? "col-span-2 row-span-2"
                                  : imgIndex === 1
                                    ? "col-span-2"
                                    : "col-span-1"
                              }`}
                            >
                              <Image
                                src={src}
                                alt={`${step.location} – photo ${imgIndex + 1}`}
                                fill
                                sizes={
                                  imgIndex === 0
                                    ? "(min-width: 640px) 50vw, 100vw"
                                    : "(min-width: 640px) 25vw, 50vw"
                                }
                                className="object-cover"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </details>
                </div>
              </div>
            </div>
          );
        })}

        <div
          style={{
            height: height + "px",
          }}
          className="absolute left-[2.25rem] top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-[#173A33]/15 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] dark:via-neutral-700 sm:left-[2.25rem] md:left-[3.25rem]"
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
