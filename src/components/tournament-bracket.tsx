'use client';

const Match = ({ players, isWinner }: { players: string[], isWinner?: boolean }) => (
  <div className="flex flex-col gap-1 w-48">
    {players.map((player, index) => (
      <div key={index} className={`bg-secondary text-foreground p-2 rounded-md text-sm ${isWinner && index === 0 ? 'border-2 border-primary font-bold' : ''}`}>
        {player || 'TBD'}
      </div>
    ))}
  </div>
);

const Round = ({ matches, title }: { matches: string[][], title: string }) => (
  <div className="flex flex-col items-center gap-12">
    <h3 className="font-headline text-2xl text-primary">{title}</h3>
    <div className="flex flex-col gap-12 relative">
      {matches.map((match, index) => (
        <div key={index} className="relative flex items-center">
          <Match players={match} />
          <div className="absolute left-full top-1/2 w-8 h-px bg-border"></div>
          {index % 2 === 0 && (
            <div className="absolute left-[calc(100%+2rem)] top-1/2 w-px h-[calc(100%+3rem)] bg-border"></div>
          )}
        </div>
      ))}
      <div className="absolute left-[calc(100%+4rem)] top-1/4 w-8 h-px bg-border"></div>
      <div className="absolute left-[calc(100%+4rem)] top-3/4 w-8 h-px bg-border"></div>
      <div className="absolute left-[calc(100%+4rem)] top-1/4 w-px h-1/2 bg-border"></div>
    </div>
  </div>
);

export function TournamentBracket({ participants }: { participants: string[] }) {
  const quarterFinals = [];
  for (let i = 0; i < participants.length; i += 2) {
    quarterFinals.push([participants[i], participants[i + 1]]);
  }

  const semiFinals = [
    [participants[0], 'TBD'],
    [participants[4], 'TBD'],
  ];

  const finals = [
    [participants[0], 'TBD'],
  ];
  
  const winner = [
    [participants[0]]
  ];

  return (
    <div className="flex gap-24 items-start text-foreground">
      <Round matches={quarterFinals} title="Quarter Finals" />
      <div className="flex flex-col items-center gap-48 mt-[5.5rem]">
        <h3 className="font-headline text-2xl text-primary">Semi Finals</h3>
        <div className="flex flex-col gap-48 relative">
           <Match players={semiFinals[0]} />
           <div className="absolute left-full top-1/2 w-8 h-px bg-border"></div>
           <Match players={semiFinals[1]} />
           <div className="absolute left-[calc(100%+2rem)] top-1/2 w-px h-[calc(100%+12rem)] bg-border -translate-y-1/2"></div>
        </div>
      </div>
       <div className="flex flex-col items-center gap-12 mt-[15rem]">
        <h3 className="font-headline text-2xl text-primary">Finals</h3>
        <div className="relative flex items-center">
            <Match players={finals[0]} />
            <div className="absolute left-full top-1/2 w-8 h-px bg-border"></div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-12 mt-[15rem]">
        <h3 className="font-headline text-2xl text-yellow-300">Winner</h3>
         <Match players={winner[0]} isWinner={true} />
      </div>
    </div>
  );
}
