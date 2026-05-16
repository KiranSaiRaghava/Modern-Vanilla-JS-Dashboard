// 1. Weather API Integration
async function fetchWeather() {
    // Note: In a real app, use a secure backend for keys. 
    // This uses a public sample endpoint for demonstration.
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true');
        const data = await response.json();
        
        document.getElementById('temp').innerText = `${data.current_weather.temperature}°C`;
        document.getElementById('location').innerText = "Berlin, DE (Demo)";
        document.getElementById('description').innerText = "Real-time Weather Data Fetched";
    } catch (error) {
        console.error("Weather fetch failed", error);
    }
}

// 2. Task Management Logic
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');

function addTask() {
    const text = taskInput.value;
    if (text === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;
    
    taskList.appendChild(li);
    taskInput.value = '';
}

// Initialize
fetchWeather();