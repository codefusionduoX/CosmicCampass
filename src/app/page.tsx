"use client";

import { PlanetExplorer } from '@/components/planet-explorer';
import { DistanceCalculator } from '@/components/distance-calculator';
import { SolarSystemScale } from '@/components/solar-system-scale';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="py-6 px-4 md:px-8 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-sm z-20">
        <div className="container mx-auto flex items-center gap-4">
          <div className="p-2 bg-accent/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
              <path d="M19.07 4.93a10 10 0 0 0-16.25 11.25"/>
              <path d="m5 21 3-3"/>
              <path d="m16 8 5-5"/>
            </svg>
          </div>
          <h1 className="text-3xl font-headline font-bold">
            Cosmic Compass
          </h1>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 md:px-8 py-8">
        <Tabs defaultValue="explorer" className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 max-w-lg mx-auto bg-card/50 border">
            <TabsTrigger value="explorer">Planet Explorer</TabsTrigger>
            <TabsTrigger value="calculator">Distance Calculator</TabsTrigger>
            <TabsTrigger value="scale">System Scale</TabsTrigger>
          </TabsList>
          <TabsContent value="explorer" className="mt-8">
            <PlanetExplorer />
          </TabsContent>
          <TabsContent value="calculator" className="mt-8">
            <DistanceCalculator />
          </TabsContent>
          <TabsContent value="scale" className="mt-8">
            <SolarSystemScale />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="py-6 px-4 md:px-8 border-t border-border/50 text-center text-muted-foreground text-sm">
        <p>Explore the wonders of our solar system with Cosmic Compass.</p>
      </footer>
    </div>
  );
}
