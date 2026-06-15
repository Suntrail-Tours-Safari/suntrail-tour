import React from "react";
import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  MapPin,
  Star,
  Award,
  Tent,
  Sparkles,
  ChevronRight,
  Eye,
  CheckCircle,
} from "lucide-react";
import { accommodations } from "@/data/botswana";
import { Badge } from "../ui/badge";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

function CampsLodge() {
  // Rating Stars Component
  interface RatingStarsProps {
    rating: number;
  }

  const RatingStars = ({ rating }: RatingStarsProps) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
      <div className="flex items-center gap-1">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < fullStars
                  ? "fill-yellow-500 text-yellow-500"
                  : i === fullStars && hasHalfStar
                    ? "fill-yellow-500 text-yellow-500 half-star"
                    : "text-gray-300 dark:text-gray-600"
              }`}
            />
          ))}
        </div>
        <span className="text-xl font-semibold ml-2">{rating}</span>
        <span className="text-md text-muted-foreground">(342 avis)</span>
      </div>
    );
  };

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 3500,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }),
      ]}
      className="relative w-full"
    >
      <CarouselContent>
        {accommodations.map((site, idx) => (
          <CarouselItem key={idx} className="pl-4 sm:basis-1/2 lg:basis-1/3">
            <Card className="p-0 flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={site.image}
                  alt={site.title}
                  width={1280}
                  height={900}
                  loading="lazy"
                  className="size-full object-cover object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <Badge className="bg-[#BA6827]">
                  <p className="absolute left-4 top-4 rounded-full bg-[#BA6827] px-3 py-1 text-sm font-semibold text-white shadow">
                    {site.category}
                  </p>
                </Badge>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.18_0.02_60/0.85)] to-transparent p-5">
                  <h3 className="font-display text-2xl text-white mb-0 pb-0">
                    {site.title}
                  </h3>
                  <p className="mt-0 flex items-center gap-1.5 text-xs text-white">
                    <MapPin className="size-5" /> {site.location}
                  </p>
                </div>
              </div>
              <CardContent>
                <div className="flex flex-1 flex-col p-6">
                  {/* Rating */}
                  <div className="mb-3">
                    <RatingStars rating={site.rating} />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {site.text}
                  </p>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {site.awards.map((award, awardIdx) => (
                      <span
                        key={awardIdx}
                        className={`inline-flex items-center gap-1.5 text-lg px-3 py-1.5 rounded-full font-medium transition-all duration-200 cursor-default leading-none`}
                      >
                        <CheckCircle
                          size={10}
                          className="h-5 w-5 shrink-0 -translate-y-px"
                        />
                        <span>{award}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex justify-center gap-3 max-w-xl items-end mx-auto">
        <CarouselPrevious
          variant="default"
          className="static left-auto right-auto top-auto size-11 translate-x-0 translate-y-0 border-[#BA6827] bg-[#BA6827] text-white hover:bg-[#BA6827]/90"
          style={{
            backgroundColor: "#BA6827",
            borderColor: "#BA6827",
            color: "#fff",
            width: "50px",
            height: "40px",
          }}
        />
        <CarouselNext
          variant="default"
          className="static left-auto right-auto top-auto size-11 translate-x-0 translate-y-0 border-[#BA6827] bg-[#BA6827] text-white hover:bg-[#BA6827]/90"
          style={{
            backgroundColor: "#BA6827",
            borderColor: "#BA6827",
            color: "#fff",
            width: "50px",
            height: "40px",
          }}
        />
      </div>
    </Carousel>
  );
}

export default CampsLodge;
