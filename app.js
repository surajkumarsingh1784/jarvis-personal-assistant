const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    var day = new Date();
    var hour = day.getHours();

    if (hour >= 0 && hour < 12) {
        speak("Good Morning Suraj sir...");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon Master Suraj...");
    } else {
        speak("Good Evening Sir Suraj...");
    }
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('jarvis-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.className = newTheme;
    localStorage.setItem('jarvis-theme', newTheme);
    speak(`Switched to ${newTheme} mode`);
}

document.querySelector('.theme-toggle-btn').addEventListener('click', toggleTheme);

window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('jarvis-theme') || 'light';
    document.body.className = savedTheme;
    speak("Initializing JARVIS for Suraj. Ready to assist you!");
    wishMe();
    startNewsUpdates();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = 'en-IN';
recognition.interimResults = false;
recognition.continuous = false;

// Ensure takeCommand is imported if it's in a separate file
// import { takeCommand } from './takeCommand.js';

function handleUnknownCommand(command) {
    speak(`I'm sorry, I couldn't understand the command: ${command}. Please try again.`);
    content.textContent = `Unknown command: "${command}". Please try again.`;
}

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    content.textContent = transcript;
    const commandHandled = takeCommand(transcript.toLowerCase());
    if (!commandHandled) {
        handleUnknownCommand(transcript);
    }
};

recognition.onerror = (event) => {
    speak("I couldn't hear you properly. Please try again.");
    content.textContent = "Click the mic and try again...";
};

btn.addEventListener('click', () => {
    content.textContent = "Listening...";
    recognition.start();
});

let newsInterval;

function fetchAndSpeakNews() {
    const apiKey = 'YOUR_NEWS_API_KEY'; // Replace with your NewsAPI key
    const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.articles && data.articles.length > 0) {
                const topHeadlines = data.articles.slice(0, 3).map((article, index) => `${index + 1}. ${article.title}`).join(' ');
                speak(`Here are the latest news headlines: ${topHeadlines}`);
                content.textContent = `Latest News: ${topHeadlines}`;
            } else {
                speak("Sorry, I couldn't find any news at the moment.");
                content.textContent = "No news available at the moment.";
            }
        })
        .catch(() => {
            speak("Sorry, I couldn't fetch the news right now.");
            content.textContent = "Error fetching news.";
        });
}

function startNewsUpdates() {
    fetchAndSpeakNews(); // Fetch news immediately
    newsInterval = setInterval(fetchAndSpeakNews, 300000); // Update every 5 minutes
}

function stopNewsUpdates() {
    clearInterval(newsInterval);
    speak("Stopped updating news headlines.");
}