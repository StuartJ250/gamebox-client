import React from 'react';
import GameGrid from "../components/GameGrid.jsx";

const Library = () => {
    return (
        <div className="p-2">
            <h1 className="text-2xl font-semibold mb-4"> Game Library </h1>
            <GameGrid />
        </div>
    );
};
export default Library;
