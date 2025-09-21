import Image from 'next/image';
import type { Character } from '@/lib/characters';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CharacterCardProps {
  character: Character;
  image?: ImagePlaceholder;
  className?: string;
}

export function CharacterCard({ character, image, className }: CharacterCardProps) {
  return (
    <Card className={cn(
        "group relative overflow-hidden border-2 border-primary/50 bg-card/50 transition-all duration-300 hover:border-primary hover:scale-105 hover:shadow-2xl hover:shadow-primary/30",
        className
      )}>
      <CardContent className="p-0 aspect-[2/3] relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </CardContent>
      <CardFooter className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
        <h3 className="font-headline text-2xl text-primary w-full text-center transition-all group-hover:text-yellow-300" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.8)' }}>
          {character.name}
        </h3>
      </CardFooter>
    </Card>
  );
}
