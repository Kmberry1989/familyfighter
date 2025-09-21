import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/bg/1920/1080"
          alt="Arcade background"
          fill
          className="object-cover opacity-20"
          data-ai-hint="abstract geometric"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center text-foreground">
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl tracking-tighter" style={{ textShadow: '4px 4px 0px hsl(var(--accent))' }}>
          FamilyFighter!
        </h1>
        <p className="font-headline text-2xl md:text-3xl lg:text-4xl text-primary" style={{ textShadow: '2px 2px 0px hsl(var(--primary-foreground))' }}>
          Home, Sweet Home
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-6">
          <Link href="/character-select" passHref>
            <Button size="lg" className="font-headline text-2xl px-10 py-8 animate-pulse">
              PRESS START
            </Button>
          </Link>
          <Link href="/tournament" passHref>
            <Button size="lg" variant="secondary" className="font-headline text-2xl px-10 py-8">
              TOURNAMENT
            </Button>
          </Link>
        </div>
        
        <p className="mt-24 text-muted-foreground text-sm">
          Select a character and enter the arena!
        </p>
      </div>
    </main>
  );
}
