"use client";
import type { Planet } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { findImage } from '@/lib/placeholder-images';

interface PlanetSelectorProps {
  planets: Planet[];
  selectedPlanet: Planet;
  onSelectPlanet: (planet: Planet) => void;
}

export function PlanetSelector({ planets, selectedPlanet, onSelectPlanet }: PlanetSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {planets.map((planet) => {
        const planetImage = findImage(planet.image);
        return (
          <Button
            key={planet.id}
            variant="ghost"
            onClick={() => onSelectPlanet(planet)}
            className={cn(
              "h-auto flex flex-col gap-2 p-3 rounded-lg border-2",
              selectedPlanet.id === planet.id
                ? 'border-accent bg-accent/10'
                : 'border-transparent hover:border-accent/50 hover:bg-accent/5'
            )}
          >
            {planetImage && <Image src={planetImage.imageUrl} alt={planet.name} width={64} height={64} className="rounded-full object-cover w-16 h-16" data-ai-hint={planetImage.imageHint} />}
            <span className="font-headline">{planet.name}</span>
          </Button>
        );
      })}
    </div>
  );
}
