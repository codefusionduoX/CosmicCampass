"use client";
import { useState, useTransition } from 'react';
import type { Planet } from '@/lib/types';
import { generatePlanetImage } from '@/ai/flows/generate-planet-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { findImage } from '@/lib/placeholder-images';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export function PlanetImageGallery({ planet }: { planet: Planet }) {
  const [perspective, setPerspective] = useState('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!perspective) {
        toast({ title: 'Error', description: 'Please enter a perspective.', variant: 'destructive' });
        return;
    }
    startTransition(async () => {
        try {
            const result = await generatePlanetImage({ planetName: planet.name, perspective });
            if (result.imageDataUri) {
                setGeneratedImages(prev => [result.imageDataUri, ...prev]);
                setPerspective('');
            } else {
                throw new Error("No image data returned");
            }
        } catch (error) {
            console.error(error);
            toast({ title: 'Generation Failed', description: 'Could not generate image. Please try again.', variant: 'destructive' });
        }
    });
  };

  const galleryImages = planet.gallery
    .map(item => findImage(item.id))
    .filter((item): item is NonNullable<typeof item> => !!item);

  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Image Gallery</CardTitle>
        <CardDescription>Real and AI-generated images of {planet.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {galleryImages.map(img => (
            <div key={img.id} className="aspect-square rounded-lg overflow-hidden relative group border border-border/50">
              <Image src={img.imageUrl} alt={img.imageHint} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={img.imageHint} />
            </div>
          ))}
          {generatedImages.map((imgDataUri, index) => (
             <div key={`gen-${index}`} className="aspect-square rounded-lg overflow-hidden relative group border border-accent/50">
               <Image src={imgDataUri} alt={`Generated image of ${planet.name} from perspective: ${perspective}`} fill className="object-cover" />
             </div>
          ))}
        </div>
        <div className="space-y-4">
          <h3 className="font-headline text-lg">Generate a new perspective</h3>
          <div className="flex gap-2">
            <Input 
              placeholder={`e.g., "viewed from its moon Phobos"`} 
              value={perspective}
              onChange={(e) => setPerspective(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              disabled={isPending}
            />
            <Button onClick={handleGenerate} disabled={isPending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {isPending ? <Loader2 className="animate-spin" /> : <Wand2 />}
              <span className="ml-2 hidden sm:inline">Generate</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
