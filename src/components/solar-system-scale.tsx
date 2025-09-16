import { planets } from '@/lib/planet-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { findImage } from '@/lib/placeholder-images';

const maxDiameter = Math.max(...planets.map(p => p.diameterKm));
const maxDistance = Math.max(...planets.map(p => p.distanceFromSun));
const maxPeriodDays = Math.max(...planets.map(p => p.orbitalPeriodDays));

export function SolarSystemScale() {
  const sortedByDistance = [...planets].sort((a, b) => a.distanceFromSun - b.distanceFromSun);
  const sortedBySize = [...planets].sort((a,b) => b.diameterKm - a.diameterKm);

  return (
    <div className="space-y-8">
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Relative Planet Sizes</CardTitle>
          <CardDescription>Visual comparison of the diameters of the planets. Not to scale with distances.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex items-end justify-center gap-4 lg:gap-8 h-64">
            {sortedBySize.map(planet => {
              const planetImage = findImage(planet.image);
              const scale = planet.diameterKm / maxDiameter;
              return (
                <div key={planet.id} className="flex flex-col items-center gap-2 group transition-all duration-300" style={{ height: `${Math.max(scale * 100, 5)}%` }}>
                  <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-110" style={{ aspectRatio: '1/1' }}>
                    {planetImage && <Image src={planetImage.imageUrl} alt={planet.name} fill className="object-contain" data-ai-hint={planetImage.imageHint}/>}
                  </div>
                  <p className="text-xs font-headline opacity-75 group-hover:opacity-100 whitespace-nowrap">{planet.name}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Relative Distances from the Sun</CardTitle>
          <CardDescription>Scroll to see the vast distances between planets. Planet sizes are not to scale here.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
            <ScrollArea className="w-full whitespace-nowrap rounded-md border p-4">
                <div className="relative h-40 w-[8000px] flex items-center bg-grid">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-yellow-400 shadow-[0_0_20px_#facc15]"></div>
                        <p className="text-xs mt-2">Sun</p>
                    </div>
                    {sortedByDistance.map(planet => {
                        const planetImage = findImage(planet.image);
                        const position = (planet.distanceFromSun / maxDistance) * 98 + 2; 
                        return (
                            <div key={planet.id} className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 group" style={{ left: `${position}%` }}>
                                <div className="flex flex-col items-center">
                                    {planetImage && <Image src={planetImage.imageUrl} alt={planet.name} width={32} height={32} className="rounded-full w-8 h-8 object-cover border-2 border-accent/50 group-hover:scale-125 group-hover:border-accent transition-all duration-300" data-ai-hint={planetImage.imageHint} />}
                                    <p className="text-xs mt-2 whitespace-normal text-center">{planet.name}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
        </CardContent>
      </Card>

      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Orbital Periods</CardTitle>
          <CardDescription>How long it takes for each planet to complete one orbit around the Sun.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
            {sortedByDistance.map(planet => {
                const width = (Math.log(planet.orbitalPeriodDays) / Math.log(maxPeriodDays)) * 100;
                return (
                    <div key={planet.id} className="flex items-center gap-4 group">
                        <p className="w-24 font-headline text-sm text-right text-muted-foreground group-hover:text-foreground">{planet.name}</p>
                        <div className="flex-1 bg-background/50 rounded-full h-6">
                            <div className="bg-gradient-to-r from-accent/50 to-accent h-6 rounded-full flex items-center justify-end pr-3 transition-all duration-500 group-hover:shadow-[0_0_10px_hsl(var(--accent))]" style={{width: `${width}%`}}>
                                <span className="text-xs font-bold text-accent-foreground">{planet.overview.orbitalPeriod}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
             <p className="text-xs text-muted-foreground text-center pt-2">Note: Bar length is on a logarithmic scale for better visualization.</p>
        </CardContent>
      </Card>
    </div>
  );
}
