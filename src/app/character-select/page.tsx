import Link from 'next/link';
import { characters } from '@/lib/characters';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CharacterCard } from '@/components/character-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CharacterSelectPage() {
  return (
    <div className="flex flex-col items-center min-h-screen w-full p-4 sm:p-8">
      <header className="w-full max-w-7xl flex items-center justify-between mb-8">
        <Link href="/" passHref>
          <Button variant="secondary" size="icon">
            <ArrowLeft />
            <span className="sr-only">Back to Home</span>
          </Button>
        </Link>
        <h1 className="font-headline text-4xl sm:text-6xl text-center text-primary" style={{ textShadow: '2px 2px 0px hsl(var(--primary-foreground))' }}>
          SELECT YOUR FIGHTER
        </h1>
        <div className="w-10"></div>
      </header>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-7xl">
        {characters.map((character) => {
          const image = PlaceHolderImages.find((img) => img.id === character.imageId);
          return (
            <Link key={character.id} href={`/fight?p1=${character.id}`} passHref>
              <CharacterCard character={character} image={image} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
