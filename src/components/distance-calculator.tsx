"use client";
import { useState } from 'react';
import { planets } from '@/lib/planet-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ArrowLeftRight, Ruler } from 'lucide-react';

const AU_TO_KM = 149597870.7;

export function DistanceCalculator() {
  const [planetA, setPlanetA] = useState<string | undefined>(undefined);
  const [planetB, setPlanetB] = useState<string | undefined>(undefined);
  const [distance, setDistance] = useState<{ km: string, au: string } | null>(null);

  const handleCalculate = () => {
    if (!planetA || !planetB) {
      setDistance(null);
      return;
    }
    if (planetA === planetB) {
        setDistance({ km: '0', au: '0' });
        return;
    }

    const pA = planets.find(p => p.id === planetA);
    const pB = planets.find(p => p.id === planetB);
    if (!pA || !pB) {
      setDistance(null);
      return;
    }

    const distAu = Math.abs(pA.distanceFromSun - pB.distanceFromSun);
    const distKm = distAu * AU_TO_KM;

    setDistance({
      km: distKm.toLocaleString('en-US', { maximumFractionDigits: 0 }),
      au: distAu.toLocaleString('en-US', { maximumFractionDigits: 3 }),
    });
  };

  return (
    <Card className="max-w-2xl mx-auto bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Interplanetary Distance Calculator</CardTitle>
        <CardDescription>Calculate the average distance between two planets based on their orbits.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <Select value={planetA} onValueChange={setPlanetA}>
            <SelectTrigger><SelectValue placeholder="Select Planet 1" /></SelectTrigger>
            <SelectContent>
              {planets.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <ArrowLeftRight className="w-6 h-6 text-muted-foreground mx-auto" />
          <Select value={planetB} onValueChange={setPlanetB}>
            <SelectTrigger><SelectValue placeholder="Select Planet 2" /></SelectTrigger>
            <SelectContent>
              {planets.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleCalculate} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg" disabled={!planetA || !planetB}>
          <Ruler className="mr-2"/>
          Calculate Distance
        </Button>
        {distance && (
          <Card className="bg-background/50 text-center p-6 border-dashed">
            <CardDescription>Average distance between {planets.find(p=>p.id===planetA)?.name} and {planets.find(p=>p.id===planetB)?.name}</CardDescription>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                    <p className="text-4xl font-bold font-headline text-accent">{distance.au}</p>
                    <p className="text-muted-foreground">Astronomical Units (AU)</p>
                </div>
                <div>
                    <p className="text-4xl font-bold font-headline">{distance.km}</p>
                    <p className="text-muted-foreground">Kilometers (km)</p>
                </div>
            </div>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
