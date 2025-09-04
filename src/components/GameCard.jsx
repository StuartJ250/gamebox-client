import React from 'react'

const GameCard = ( { game, onLaunch} ) => {
    return (
        <div
            key = {game.id}
            className="relative group rounded-xl overflow-hidden shadow-lg bg-gray-800 transistion transform hover:scale-105 hover:shadow-2xl"
            onClick={() => window.electronAPI.launchGame(game.executablePath)}
        >
            <img
                src={game.coverImage}
                alt={game.name}
                className="w-full h-full object-cover"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-2" >
                <h3 className="text-white text-sm font-semibold truncate">
                    {game.name}
                </h3>
                <button className="mt-1 bg-teal-500 hover:bg-teal-400 text-black text-xs px-2 py-1 rounded self-start">
                    Play
                </button>
            </div>
        </div>
    );
};

export default GameCard;
