import React from 'react'
 import { motion, AnimatePresence } from "framer-motion";
 import { 
  Compass, 
  Map, 
  Building, 
  Leaf, 
  Languages, 
  HeartHandshake,
  ChevronRight,
  Sparkles,
  Shield,
  Star
} from 'lucide-react';
import Image from 'next/image';

function WhySuntrail() {
  return (
   
    <div>
  {/* Background decorative elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.02] blur-3xl"></div>
  </div>

  <div className="container-x relative z-10">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center max-w-4xl mx-auto mb-20"
    >
      
      
     <div className="max-w-4xl lg:max-w-5xl mx-auto text-center items-center mb-10">
                 <span className="inline-flex gap-4 items-center text-md text-[#BA6827]">
                   <Image width={30} height={30} src="/assets/images/banner/icon/06.svg" alt="icon"/>
                   Notre engagement
                 </span>
                 <h2>Pourquoi confier votre Botswana à Suntrail ?</h2>
                 <p>Nous ne vendons pas des voyages — nous créons des expériences. Voici ce qui fait la différence.</p> 
               </div>
      
      
    </motion.div>

    {/* Features Grid */}
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {[
        {
          icon: Compass,
          title: "Expertise locale de l'Afrique australe",
          description: "Notre équipe connaît chaque camp, chaque concession, chaque saison du Botswana. Nos recommandations viennent du terrain et d'un réseau de partenaires locaux de confiance — pas d'un catalogue ou d'un algorithme.",
          color: "from-orange-500 to-amber-500",
          bgColor: "bg-orange-50 dark:bg-orange-950/20",
          iconColor: "text-orange-600"
        },
        {
          icon: Map,
          title: "Itinéraires 100% sur mesure",
          description: "Chaque voyage est conçu autour de vos envies, votre rythme et votre budget. Safari romantique à deux, aventure en famille, photographie animalière ou immersion culturelle — nous adaptons chaque détail à vos attentes.",
          color: "from-emerald-500 to-teal-500",
          bgColor: "bg-emerald-50 dark:bg-emerald-950/20",
          iconColor: "text-emerald-600"
        },
        {
          icon: Building,
          title: "Sélection rigoureuse des lodges",
          description: "Nous visitons et sélectionnons personnellement chaque lodge et camp de notre catalogue selon des critères stricts : qualité des guides, localisation, intégration environnementale, cuisine et authenticité de l'expérience proposée.",
          color: "from-blue-500 to-cyan-500",
          bgColor: "bg-blue-50 dark:bg-blue-950/20",
          iconColor: "text-blue-600"
        },
        {
          icon: Leaf,
          title: "Approche responsable du safari",
          description: "Nous travaillons exclusivement avec des partenaires engagés dans la conservation et le développement des communautés locales. Voyager au Botswana avec Suntrail, c'est contribuer directement à la protection de la faune sauvage.",
          color: "from-green-500 to-emerald-500",
          bgColor: "bg-green-50 dark:bg-green-950/20",
          iconColor: "text-green-600"
        },
        {
          icon: Languages,
          title: "Accompagnement francophone",
          description: "De la demande de devis à votre retour, notre équipe vous accompagne en français à chaque étape. Nos partenaires locaux sont également sélectionnés pour leur capacité à accueillir des voyageurs francophones.",
          color: "from-purple-500 to-indigo-500",
          bgColor: "bg-purple-50 dark:bg-purple-950/20",
          iconColor: "text-purple-600"
        },
        {
          icon: HeartHandshake,
          title: "Sérénité avant, pendant, après",
          description: "Assistance disponible pendant tout votre séjour. Vols perturbés, changements de dernière minute, imprévus climatiques — notre équipe est là pour gérer à votre place et vous permettre de vous concentrer sur l'essentiel : profiter.",
          color: "from-rose-500 to-pink-500",
          bgColor: "bg-rose-50 dark:bg-rose-950/20",
          iconColor: "text-rose-600"
        }
      ].map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group relative"
        >
          {/* Card */}
          <div className="relative h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
            
            {/* Decorative dot pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute top-4 right-4 w-1 h-1 rounded-full bg-primary/20"></div>
              <div className="absolute top-8 right-8 w-1 h-1 rounded-full bg-primary/20"></div>
              <div className="absolute top-12 right-12 w-1 h-1 rounded-full bg-primary/20"></div>
            </div>
            
            {/* Icon */}
            <div className={`relative w-20 h-20 rounded-xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <feature.icon className={`w-15 h-15 ${feature.iconColor}`} />
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
            </div>
            
            {/* Title */}
            <h4 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
              {feature.title}
            </h4>
            
            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-sm">
              {feature.description}
            </p>
            
            {/* Decorative line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Bottom CTA */}
    {/* <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mt-20 text-center"
    >
      <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-all duration-300 group cursor-pointer">
        <Shield className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium">Confiance et transparence</span>
        <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
      </div>
      <p className="text-xs text-muted-foreground mt-4">
        +50 voyages organisés • 98% de clients satisfaits • Assistance 24/7
      </p>
    </motion.div> */}
  </div>
</div>
  )
}

export default WhySuntrail