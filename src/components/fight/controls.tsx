import { ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { FistIcon, HeavyFistIcon } from '@/components/icons';

export type ActionType = 'light-attack' | 'heavy-attack' | 'block';
export type MoveType = 'forward' | 'back';

interface ControlsProps {
  onAction: (action: ActionType | MoveType) => void;
}

const ControlButton = ({ children, onClick, className }: { children: React.ReactNode, onClick: () => void, className?: string }) => (
  <button
    onClick={onClick}
    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/30 backdrop-blur-sm border-2 border-primary/70 text-primary flex items-center justify-center active:scale-95 active:bg-primary/50 transition-all ${className}`}
    onTouchStart={(e) => e.preventDefault()}
  >
    {children}
  </button>
);

export function Controls({ onAction }: ControlsProps) {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {/* Movement Controls */}
      <div className="absolute bottom-8 left-8 flex gap-4 pointer-events-auto">
        <ControlButton onClick={() => onAction('back')}>
          <ArrowLeft className="w-10 h-10" />
        </ControlButton>
        <ControlButton onClick={() => onAction('forward')}>
          <ArrowRight className="w-10 h-10" />
        </ControlButton>
      </div>

      {/* Action Controls */}
      <div className="absolute bottom-8 right-8 grid grid-cols-2 gap-4 pointer-events-auto">
        <ControlButton onClick={() => onAction('light-attack')} className="col-start-2">
          <FistIcon className="w-10 h-10" />
        </ControlButton>
        <ControlButton onClick={() => onAction('heavy-attack')} className="col-start-1 row-start-1">
          <HeavyFistIcon className="w-10 h-10" />
        </ControlButton>
        <ControlButton onClick={() => onAction('block')} className="row-start-2">
          <Shield className="w-10 h-10" />
        </ControlButton>
      </div>
    </div>
  );
}
