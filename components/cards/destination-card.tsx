"use client";

import Image from "next/image";
import { Heart, Share2, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Destination } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="overflow-hidden rounded-lg">
      <GlassCard className="h-full overflow-hidden">
        <div className="relative aspect-[4/3]">
          <Image src={destination.image} alt={`${destination.name}, ${destination.location}`} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 100vw" />
          <div className="absolute left-3 top-3">
            <Badge>{destination.category}</Badge>
          </div>
        </div>
        <div className="grid gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">{destination.name}</h3>
              <p className="text-sm text-muted-foreground">{destination.location}</p>
            </div>
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Star className="h-4 w-4 fill-secondary text-secondary" />
              {destination.rating}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{destination.description}</p>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold">{formatCurrency(destination.cost)} est.</span>
            <div className="flex gap-1">
              <Button aria-label="Save destination" size="icon" variant="ghost">
                <Heart className="h-4 w-4" />
              </Button>
              <Button aria-label="Share destination" size="icon" variant="ghost">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button variant="outline">View details</Button>
        </div>
      </GlassCard>
    </motion.article>
  );
}
