"use client";
import { useState } from 'react';
import { planets } from '@/lib/planet-data';
import type { Planet } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlanetSelector } from './planet-selector';
import { PlanetOverview } from './planet-overview';
import { DiscoveryTimeline } from './discovery-timeline';
import { Planet3DView } from './planet-3d-view';
import { PlanetImageGallery } from './planet-image-gallery';

export function PlanetExplorer() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(planets[2]); // Default to Earth

  return (
    <div className="flex flex-col gap-8">
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Select a Planet</CardTitle>
          <CardDescription>Choose a celestial body to explore its details.</CardDescription>
        </CardHeader>
        <CardContent>
          <PlanetSelector planets={planets} selectedPlanet={selectedPlanet} onSelectPlanet={setSelectedPlanet} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <PlanetOverview planet={selectedPlanet} />
          <PlanetImageGallery planet={selectedPlanet} />
        </div>
        <div className="lg:col-span-1 flex flex-col gap-8">
           <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="font-headline text-xl">3D Model</CardTitle>
              <CardDescription>Click and drag to rotate the planet.</CardDescription>
            </CardHeader>
            <CardContent>
              <Planet3DView 
                planetId={selectedPlanet.id}
                textureUrl={selectedPlanet.texture} 
                normalMapUrl={selectedPlanet.normalMap}
                cloudTextureUrl={selectedPlanet.cloudTexture}
                ringTextureUrl={selectedPlanet.ringTexture}
                key={selectedPlanet.id} 
              />
            </CardContent>
          </Card>
          <DiscoveryTimeline planet={selectedPlanet} />
        </div>
      </div>
    </div>
  );
}
