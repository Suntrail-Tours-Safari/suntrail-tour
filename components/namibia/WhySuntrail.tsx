"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building,
  Compass,
  HeartHandshake,
  Languages,
  Leaf,
  Map,
} from "lucide-react";

import { suntrailReasons } from "@/data/namibie";

const featureStyles = [
  {
    icon: Compass,
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
    iconColor: "text-orange-600",
  },
  {
    icon: Map,
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/20",
    iconColor: "text-emerald-600",
  },
  {
    icon: Building,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    iconColor: "text-blue-600",
  },
  {
    icon: Leaf,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    iconColor: "text-green-600",
  },
  {
    icon: Languages,
    color: "from-purple-500 to-indigo-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    iconColor: "text-purple-600",
  },
  {
    icon: HeartHandshake,
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-50 dark:bg-rose-950/20",
    iconColor: "text-rose-600",
  },
];

export default function WhySuntrail() {
  return (
    <div className="relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <div className="mx-auto mb-10 max-w-5xl text-center">
            <span className="inline-flex items-center gap-4 text-md text-[#BA6827]">
              <Image
                width={30}
                height={30}
                src="/assets/images/banner/icon/06.svg"
                alt="icon"
              />
              Notre engagement
            </span>
            <h2>Pourquoi confier votre Namibie à Suntrail ?</h2>
            <p>
              Nous ne vendons pas des voyages — nous créons des expériences.
              Voici ce qui fait la différence.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {suntrailReasons.map((reason, index) => {
            const style = featureStyles[index % featureStyles.length];
            const Icon = style.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-border/50 bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-2xl">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${style.color} opacity-0 transition-opacity duration-500 group-hover:opacity-5`}
                  />

                  <div className="absolute right-0 top-0 h-32 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute right-4 top-4 h-1 w-1 rounded-full bg-primary/20" />
                    <div className="absolute right-8 top-8 h-1 w-1 rounded-full bg-primary/20" />
                    <div className="absolute right-12 top-12 h-1 w-1 rounded-full bg-primary/20" />
                  </div>

                  <div
                    className={`relative mb-6 flex h-20 w-20 items-center justify-center rounded-xl ${style.bgColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className={`h-15 w-15 ${style.iconColor}`} />
                    <div
                      className={`absolute inset-0 rounded-xl bg-gradient-to-br ${style.color} opacity-0 transition-opacity duration-300 group-hover:opacity-20`}
                    />
                  </div>

                  <h4 className="mb-3 font-display text-xl font-bold transition-colors duration-300 group-hover:text-primary">
                    {reason.title}
                  </h4>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {reason.text}
                  </p>

                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}