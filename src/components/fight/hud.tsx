import { Progress } from "@/components/ui/progress";

interface PlayerState {
  health: number;
  charge: number;
}

interface HudProps {
  p1: PlayerState;
  p2: PlayerState;
  timer: number;
}

const HealthBar = ({ health, charge, reverse = false }: { health: number, charge: number, reverse?: boolean }) => (
  <div className={`flex flex-col ${reverse ? 'items-end' : 'items-start'} gap-2 w-full`}>
    <div className="relative w-full h-8 border-2 border-foreground bg-black/50 rounded-sm">
      <Progress value={health} className="h-full [&>div]:bg-accent" />
      <div className="absolute inset-0 flex items-center justify-center font-bold text-white" style={{ textShadow: '1px 1px 2px black' }}>
        {Math.round(health)}
      </div>
    </div>
    <div className="w-2/3 h-4 border-2 border-primary/50 bg-black/50 rounded-sm">
      <Progress value={charge} className="h-full [&>div]:bg-primary" />
    </div>
  </div>
);

export function Hud({ p1, p2, timer }: HudProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-10 p-4 pointer-events-none">
      <div className="grid grid-cols-3 items-center gap-4">
        {/* Player 1 HUD */}
        <div className="flex items-center gap-4">
          <div className="text-2xl font-headline text-white" style={{ textShadow: '2px 2px 0px hsl(var(--accent))' }}>P1</div>
          <HealthBar health={p1.health} charge={p1.charge} />
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center">
          <div className="font-headline text-6xl text-primary" style={{ textShadow: '3px 3px 0px black' }}>
            {timer}
          </div>
          <div className="font-headline text-2xl text-white -mt-2">ROUND 1</div>
        </div>

        {/* Player 2 HUD */}
        <div className="flex items-center gap-4">
          <HealthBar health={p2.health} charge={p2.charge} reverse />
          <div className="text-2xl font-headline text-white" style={{ textShadow: '2px 2px 0px hsl(var(--accent))' }}>P2</div>
        </div>
      </div>
    </div>
  );
}
