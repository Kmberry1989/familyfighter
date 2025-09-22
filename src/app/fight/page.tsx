'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { Arena } from '@/components/fight/arena';
import { Hud } from '@/components/fight/hud';
import { Controls, type ActionType, type MoveType } from '@/components/fight/controls';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { characters, type Character } from '@/lib/characters';

type PlayerState = {
  health: number;
  charge: number;
  position: { x: number, z: number };
  action: 'idle' | 'light_attack' | 'heavy_attack' | 'block' | 'hit' | 'move_forward' | 'move_back';
  combo: number;
  info: Character;
};

const MAX_HEALTH = 100;
const ROUND_TIME = 99;

function FightPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const p1Id = searchParams.get('p1') || '1';
  const p2Id = searchParams.get('p2') || '2';

  const p1Info = characters.find(c => c.id === p1Id) || characters[0];
  const p2Info = characters.find(c => c.id === p2Id) || characters[1];

  const [p1, setP1] = useState<PlayerState>({ health: MAX_HEALTH, charge: 0, position: { x: -2, z: 0 }, action: 'idle', combo: 0, info: p1Info });
  const [p2, setP2] = useState<PlayerState>({ health: MAX_HEALTH, charge: 0, position: { x: 2, z: 0 }, action: 'idle', combo: 0, info: p2Info });
  const [timer, setTimer] = useState(ROUND_TIME);
  const [gameOver, setGameOver] = useState<string | null>(null);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setTimer((t) => {
        if (t > 0) return t - 1;
        
        if (p1.health > p2.health) setGameOver("Player 1 Wins by Timeout!");
        else if (p2.health > p1.health) setGameOver("Player 2 Wins by Timeout!");
        else setGameOver("Draw!");

        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [p1.health, p2.health, gameOver]);

  const resetAction = useCallback((player: 'p1' | 'p2') => {
    setTimeout(() => {
      if (player === 'p1') setP1(p => ({...p, action: 'idle'}));
      else setP2(p => ({...p, action: 'idle'}));
    }, 200);
  }, []);

  const handlePlayerAction = (action: ActionType | MoveType) => {
    if (gameOver) return;
    
    // Player 1 actions
    switch (action) {
      case 'forward':
        setP1(p => ({ ...p, action: 'move_forward', position: { ...p.position, x: p.position.x + 0.2 } }));
        resetAction('p1');
        break;
      case 'back':
        setP1(p => ({ ...p, action: 'move_back', position: { ...p.position, x: p.position.x - 0.2 } }));
        resetAction('p1');
        break;
      case 'light-attack':
        setP1(p => ({ ...p, action: 'light_attack' }));
        // Hit detection
        if (Math.abs(p1.position.x - p2.position.x) < 2) {
          setP2(p => {
            const newHealth = Math.max(0, p.health - 5);
            if (newHealth === 0) setGameOver("Player 1 Wins!");
            return {...p, health: newHealth, action: 'hit' };
          });
          resetAction('p2');
        }
        resetAction('p1');
        break;
      case 'heavy-attack':
        setP1(p => ({ ...p, action: 'heavy_attack' }));
        if (Math.abs(p1.position.x - p2.position.x) < 2.5) {
          setP2(p => {
             const newHealth = Math.max(0, p.health - 12);
            if (newHealth === 0) setGameOver("Player 1 Wins!");
            return {...p, health: newHealth, action: 'hit'};
          });
          resetAction('p2');
        }
        resetAction('p1');
        break;
      case 'block':
        setP1(p => ({ ...p, action: 'block' }));
        resetAction('p1');
        break;
    }
  };

  const handleRestart = () => {
    router.push('/character-select');
  };
  
  const handleGoHome = () => {
    router.push('/');
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <Hud p1={p1} p2={p2} timer={timer} />
      <Arena p1State={p1} p2State={p2} />
      <Controls onAction={handlePlayerAction} />

      <AlertDialog open={!!gameOver}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-4xl text-primary text-center">GAME OVER</AlertDialogTitle>
            <AlertDialogDescription className="text-center text-xl text-foreground">
              {gameOver}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="secondary" onClick={handleGoHome}>Main Menu</Button>
            <AlertDialogAction onClick={handleRestart}>Play Again</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function FightPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FightPageContent />
    </Suspense>
  )
}
