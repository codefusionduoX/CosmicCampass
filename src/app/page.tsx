"use client";

import { PlanetExplorer } from '@/components/planet-explorer';
import { DistanceCalculator } from '@/components/distance-calculator';
import { SolarSystemScale } from '@/components/solar-system-scale';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="py-4 px-4 md:px-8 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-sm z-20">
        <div className="container mx-auto flex items-center gap-2">
          <svg width="42" height="42" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <path d="M20,80 V20 H80" stroke="url(#logoGradient)" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M80,20 V80 H20" stroke="url(#logoGradient)" strokeWidth="4" fill="none" strokeLinecap="round" transform="rotate(180 50 50)" />
            <text x="50" y="55" fontFamily="Poppins, sans-serif" fontSize="40" fontWeight="600" fill="url(#logoGradient)" textAnchor="middle" alignmentBaseline="middle"> C </text>
            <text x="50" y="95" fontFamily="Poppins, sans-serif" fontSize="12" fontWeight="400" fill="hsl(var(--foreground))" textAnchor="middle" letterSpacing="4"> CFD </text>
          </svg>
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
