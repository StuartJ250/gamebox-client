import React, {useEffect, useState} from 'react';
import GameList from './GameCard';
import GameCard from "./GameCard";

const GameGrid = () => {
    const [games, setGames] = useState([]);

    useEffect(() => {
        window.electronAPI.getSteamGames().then(setGames);
    }, []);

    if (!games || !games.length) {
        return <h3 className="text-center">Welcome to GameBox Launcher! Please Sign in to see your games!</h3>;
    }

    return (
        <div className="grid grid-cols-2  md:grid-cols-4 lg:grid-cols-6 gap-4">
            {games.map((game) => (
                <GameCard key={game.id} game={game} onLaunch={onLaunch} />
            ))}
        </div>
    );
};
export default GameGrid;
