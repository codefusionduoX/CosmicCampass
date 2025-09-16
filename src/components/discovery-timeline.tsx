import type { Planet } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export function DiscoveryTimeline({ planet }: { planet: Planet }) {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Discovery Timeline</CardTitle>
        <CardDescription>Key moments in the exploration of {planet.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-6 before:absolute before:left-[11px] before:top-0 before:h-full before:w-0.5 before:bg-border/50">
          {planet.discoveries.map((discovery, index) => (
            <div key={index} className="relative flex items-start gap-4">
              <div className="z-10 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Calendar className="h-3.5 w-3.5" />
              </div>
              <div className='flex-1'>
                <p className="font-bold font-headline">{discovery.year}</p>
                <p className="text-sm text-muted-foreground">{discovery.event}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
