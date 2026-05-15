// src/api.js
import { API_KEY } from './config.js';
import { MOCK_ROSTER } from './mockData.js'; // Import your local data

const BASE_URL = 'https://v3.football.api-sports.io';

// SET THIS TO TRUE TO USE LOCAL DATA / FALSE TO USE REAL API
const USE_MOCK_DATA = true; // Change to true to save API credits during development

export async function fetchRoster(teamId) {
    // 1. If mock mode is on, return local data immediately
    if (USE_MOCK_DATA) {
        console.log("🛠️ Using Mock Data (Saving API Credits)");
        return MOCK_ROSTER;
    }

    // 2. Otherwise, do the real fetch
    const options = {
        method: 'GET',
        headers: {
            'x-apisports-key': API_KEY, // Note: Use x-apisports-key for the direct domain
        }
    };

    try {
        const response = await fetch(`${BASE_URL}/players/squads?team=${teamId}`, options);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return data.response[0].players;
    } catch (error) {
        console.error("Error fetching the roster:", error);
        return null;
    }
}