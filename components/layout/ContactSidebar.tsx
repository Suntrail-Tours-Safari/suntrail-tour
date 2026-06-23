import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Mail, Phone, MessageCircle, Check } from "lucide-react";
import Link from "next/link";

export default function ContactSidebar() {
  return (
    <aside className="space-y-6">
      {/* Contact info card */}
      <Card className="border border-amber-border/10 bg-white shadow-lg shadow-amber-500/5 rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-3 text-lg font-bold text-text-dark">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-amber to-amber-mid text-white shadow-md shadow-amber-500/30">
              <MapPin className="h-15 w-15" />
            </div>
            <h4>Nous contacter</h4>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                Adresse
              </h6>
              <p className="text-sm text-text-body leading-relaxed">
                64, Schonlein Street
                <br />
                Windhoek, Namibie
              </p>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                E-mail
              </h6>
              <span className="text-2xl font-light leading-relaxed !text-[#BA6827]">
                <Link
                  href="mailto:info@suntrailts.com"
                  className="!text-[#BA6827] text-2xl leading-relaxed transition"
                >
                  info@suntrailts.com
                </Link>
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded2xl border border-amber-border bg-amber-light text-amber">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                Téléphone
              </h6>
              <span className="text-2xl text-gray-300 font-light leading-relaxed">
                <Link
                  href="tel:+264813266654"
                  className="block !text-[#BA6827] text-2xl leading-relaxed transition"
                >
                  +(264) 81 326 6654
                </Link>
              </span>

              <span className="text-2xl text-gray-300 font-light leading-relaxed">
                <Link
                  href="tel:+264613042280"
                  className="block !text-[#BA6827] text-2xl leading-relaxed transition"
                >
                  +(264) 61 304 2280
                </Link>
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                WhatsApp
              </h6>
              <span className="text-2xl text-gray-300 font-light leading-relaxed">
                <Link
                  href="https://wa.me/264813266654"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!text-[#BA6827] text-2xl leading-relaxed transition"
                >
                  +(264) 81 326 6654
                </Link>
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber">
              <Phone className="h-5 w-5" />{" "}
              {/* Using Phone for Skype icon substitute */}
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                Skype
              </h6>
              <span className="text-2xl text-gray-300 font-light leading-relaxed">
                <Link
                  href="skype:suntrail_safaris?call"
                  className="!text-[#BA6827] text-2xl leading-relaxed transition"
                >
                  suntrail_safaris
                </Link>
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber">
              {/* <Twitter className="h-5 w-5" /> */}
            </div>
            <div>
              <h6 className="pl-4 text-[10px] font-semibold uppercase tracking-widest text-amber">
                Réseaux sociaux
              </h6>
              <div className="flex gap-2 mt-1 flex-wrap">
                <Link
                  href="https://www.facebook.com/suntrailtours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber hover:bg-amber hover:text-white hover:border-amber transition"
                  aria-label="Facebook"
                >
                  {/* <Facebook className="h-4 w-4" /> */}
                </Link>
                <Link
                  href="https://www.instagram.com/suntrailtours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber hover:bg-amber hover:text-white hover:border-amber transition"
                  aria-label="Instagram"
                >
                  {/* <Instagram className="h-4 w-4" /> */}
                </Link>
                <Link
                  href="https://www.linkedin.com/company/suntrailtours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber hover:bg-amber hover:text-white hover:border-amber transition"
                  aria-label="LinkedIn"
                >
                  {/* <Linkedin className="h-4 w-4" /> */}
                </Link>
                <Link
                  href="https://www.youtube.com/@suntrailtours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber hover:bg-amber hover:text-white hover:border-amber transition"
                  aria-label="YouTube"
                >
                  {/* <Youtube className="h-4 w-4" /> */}
                </Link>
                <Link
                  href="https://twitter.com/suntrailtours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-border bg-amber-light text-amber hover:bg-amber hover:text-white hover:border-amber transition"
                  aria-label="Twitter"
                >
                  {/* <Twitter className="h-4 w-4" /> */}
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map Card */}
      <Card className="border border-amber-border/10 bg-white shadow-lg shadow-amber-500/5 rounded-2xl overflow-hidden">
        <iframe
          title="Suntrail Tours & Safaris — Windhoek, Namibie"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.7!2d17.0847!3d-22.5609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMzJzM5LjIiUyAxN8KwMDUnMDUuMCJF!5e0!3m2!1sfr!2sna!4v1700000000000"
          width="100%"
          height="220"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Card>

      {/* Reassurance Card */}
      <Card className="border-0 bg-gradient-to-br from-amber-deep to-amber text-white shadow-xl shadow-amber-500/30 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-6 left-5 h-20 w-20 rounded-full bg-white/5" />
        <CardHeader>
          <CardTitle className="text-lg font-bold relative z-10">
            Pourquoi nous faire confiance ?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 relative z-10">
          {[
            "Agence locale basée à Windhoek depuis plus de 10 ans",
            "Devis 100 % gratuit et sans engagement",
            "Réponse garantie sous 24 heures, 7 jours sur 7",
            "Experts de 6 destinations en Afrique australe",
            "Note 5/5 sur l'ensemble de nos avis clients",
            "Paiements sécurisés, itinéraires sur mesure",
          ].map((text, i) => (
            <div
              key={i}
              className="flex gap-2 text-sm text-white/90 items-start"
            >
              <Check className="h-4 w-4 mt-0.5 text-white/70 flex-shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </aside>
  );
}
