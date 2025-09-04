const Sidebar = ({ activeTab, setActiveTab }) => {

    const menuItems = [
        {id: 'library', label: 'Library'},
        {id: 'accounts', label: 'Accounts'},
        {id: 'settings', label: 'Settings'},
    ];

    return (
        <div className="w-48 bg-gray-800 border-r border-gray-700 p-4">
            <h1 className="text-xl font-bold mb-6">GameBox Launcher</h1>
            <ul>
                {menuItems.map(item => (
                    <li key={item.id} className="mb-2">
                        <button
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full text-left px-3 py-2 rounded ${activeTab === item.id ? 'bg-teal-500' : 'bg-gray-700'}`}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;