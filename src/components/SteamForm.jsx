import React, { useState } from 'react'

const SteamForm = ( { onSubmit } ) => {

    const [ apiKey, setApiKey ] = useState( '' );
    const [ steamId, setSteamId ] = useState( '' );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (apiKey && steamId) {
            onSubmit( { apiKey, steamId } );
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-gray-800 rounded-lg shadow-md text-white">
            <div className="mb-2">
                <label className="block mb-1">Steam API Key</label>
                <input
                    type="text"
                    className="w-full p-2 rounded text-black"
                    value={ apiKey }
                    onChange={ ( e ) => setApiKey(e.target.value) }
                />
            </div>

            <div className="mb-4">
                <label className="block mb-1">Steam ID</label>
                <input
                    type="text"
                    className="w-full p-2 rounded text-black"
                    value={ steamId }
                    onChange={ ( e ) => setSteamId( e.target.value ) }
                />
            </div>
            <button type="submit" className="bg-teal-500 px-4 py-2 rounded hover:bg-teal-300">Fetch These Games!</button>
        </form>
    );
};

export default SteamForm;
