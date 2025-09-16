import type { Planet } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Orbit, Weight, Thermometer, Circle, Anchor } from 'lucide-react';

const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-background/50 rounded-lg text-center h-full">
      <div className="text-accent mb-2 drop-shadow-[0_0_5px_hsl(var(--accent))]">{icon}</div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-bold font-headline text-lg">{value}</p>
    </div>
)

export function PlanetOverview({ planet }: { planet: Planet }) {
  const iconMap = {
    diameter: <Circle className="w-6 h-6" />,
    mass: <Weight className="w-6 h-6" />,
    orbitalPeriod: <Orbit className="w-6 h-6" />,
    gravity: <Anchor className="w-6 h-6" />,
    avgTemp: <Thermometer className="w-6 h-6" />,
  }
  return (
    <Card className="bg-card/50 border-border/50 w-full">
      <CardHeader>
        <CardTitle className="font-headline text-4xl">{planet.name}</CardTitle>
        <CardDescription className="text-base pt-2">{planet.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard icon={iconMap.diameter} label="Diameter" value={planet.overview.diameter} />
          <StatCard icon={iconMap.mass} label="Mass" value={planet.overview.mass} />
          <StatCard icon={iconMap.orbitalPeriod} label="Orbital Period" value={planet.overview.orbitalPeriod} />
          <StatCard icon={iconMap.gravity} label="Gravity" value={planet.overview.gravity} />
          <StatCard icon={iconMap.avgTemp} label="Avg. Temp" value={planet.overview.avgTemp} />
        </div>
      </CardContent>
    </Card>
  );
}
