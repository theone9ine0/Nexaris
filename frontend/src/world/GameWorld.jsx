import games from '../data/games';
import GameCard from '../entities/GameCard';

export default function GameWorld() {
  return (
    <>
      {games.map((game, index) => (
        <GameCard
          key={game.id}
          game={game}
          position={[
            (index % 3) * 4 - 4,
            Math.floor(index / 3) * -3,
            -2,
          ]}
        />
      ))}
    </>
  );
}
