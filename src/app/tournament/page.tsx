import { TournamentBracket } from '@/components/tournament-bracket';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TournamentPage() {
  const participants = [
    'Ryu-san', 'Chun-li', 'Blanka-chan', 'Guile-kun',
    'Zangief', 'Dhalsim', 'E. Honda', 'M. Bison'
  ];

  return (
    <div className="flex flex-col items-center min-h-screen w-full p-4 sm:p-8">
      <header className="w-full max-w-7xl flex items-center justify-start mb-8 relative">
        <Link href="/" passHref>
          <Button variant="secondary" size="icon" className="absolute left-0">
            <ArrowLeft />
            <span className="sr-only">Back to Home</span>
          </Button>
        </Link>
        <h1 className="font-headline text-4xl sm:text-6xl text-center text-primary w-full" style={{ textShadow: '2px 2px 0px hsl(var(--primary-foreground))' }}>
          TOURNAMENT BRACKET
        </h1>
      </header>
      <div className="w-full flex justify-center overflow-x-auto p-4">
        <TournamentBracket participants={participants} />
      </div>
    </div>
  );
}
