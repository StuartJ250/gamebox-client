import React, { useState } from 'react'
import SteamForm from "./components/SteamForm.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Library from "./views/Library.jsx"
import Accounts from "./views/Accounts.jsx"
import Settings from "./views/Settings.jsx"
import './App.css'

const App = () => {

    const [activeTab, setActiveTab] = useState('library');

    /* Changing view */
    const renderView = () => {
        switch (activeTab) {
            case 'accounts': return <Accounts />;
            case 'settings': return <Settings />;
            default: return <Library />;
        }
    };


    return (
        <div className="flex h-screen text-white bg-gray-900">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="flex-1 p-4 overflow-y-auto">
                {renderView()}
            </div>
        </div>
    );



/* OLD CODE - KEEPING HERE FOR REFERENCE

    const [games, setGames] = useState([]);

    console.log('window.electronAPI: ', window.electronAPI);

    const handleLaunch = (game) => {
        console.log('launching game', game);
        if (game.executablePath) {
            window.electronAPI.launchGame(game.executablePath);
        } else {
            console.warn('no executable path found');
        }
    };


    const fetchSteamGames = async ({ apiKey, steamId}) => {
        console.log('api key and steam id ', apiKey, ' ', steamId);
        const result = await window.electronAPI.getSteamGames(apiKey, steamId);
        setGames(result);
    };

    return (
        <div className="min-h-screen bg-black text-white p-6">
            <h1 className="text-3xl font-bold mb-4">Game Library</h1>
            <SteamForm onSubmit={fetchSteamGames} />
          {games.length > 0 && <GameGrid games={games} onLaunch={handleLaunch} />}
        </div>
    );*/
};
export default App;


