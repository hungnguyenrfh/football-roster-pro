import { fetchRoster } from './api.js';

/**
 * PHASE 1 & 2: The Conductor
 * This function manages the flow: Fetch -> Logic -> UI
 */
async function init() {
    const gridContainer = document.getElementById('roster-grid');

    console.log("⚽ Football Roster Pro: Initializing...");

    try {
        // 1. Fetch the data (either from API or MockData based on your api.js toggle)
        const players = await fetchRoster(33); // 33 = Man Utd

        if (!players || players.length === 0) {
            gridContainer.innerHTML = `<p class="text-red-500">No data found. Check API key or limit.</p>`;
            return;
        }

        // 2. DEBUG: See the first item to understand the structure
        console.log("First item in data array:", players[0]);

        // 3. Normalize & Log the data
        // This ensures the code works whether the API returns {player:{name}} or just {name}
        const cleanPlayers = players.map(item => {
            const p = item.player ? item.player : item;
            return {
                id: p.id || Math.random(),
                name: p.name || 'Unknown Player',
                position: p.position || 'N/A',
                number: p.number || '-',
                photo: p.photo || 'https://via.placeholder.com/150'
            };
        });

        console.table(cleanPlayers);

        // 4. Clear loading message and Render to UI
        gridContainer.innerHTML = '';

        cleanPlayers.forEach(player => {
            const card = document.createElement('div');

            // Tailwind Glassmorphism Classes
            card.className = "bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl hover:border-blue-500/50 transition-all duration-300 group";

            card.innerHTML = `
                <div class="relative mb-4">
                    <img src="${player.photo}" alt="${player.name}" 
                         class="w-24 h-24 mx-auto rounded-full border-2 border-blue-500/30 group-hover:border-blue-500 transition-colors">
                    <span class="absolute top-0 right-1/4 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                        #${player.number}
                    </span>
                </div>
                <h3 class="text-center font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                    ${player.name}
                </h3>
                <p class="text-center text-slate-400 text-sm font-medium uppercase tracking-wider">
                    ${player.position}
                </p>
            `;

            gridContainer.appendChild(card);
        });

        console.log("✅ UI Render Complete");

    } catch (error) {
        console.error("Critical Initialization Error:", error);
        gridContainer.innerHTML = `<p class="text-red-500 font-bold">Error: ${error.message}</p>`;
    }
}

// Kick off the app
init();