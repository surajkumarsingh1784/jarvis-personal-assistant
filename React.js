import React, { useState, useEffect } from 'react';
import Lottie from 'react-lottie';
import animationListening from './animations/listening.json';
import animationSpeaking from './animations/speaking.json';
import './Jarvis.css';

export default function JarvisReact() {
    const [theme, setTheme] = useState(localStorage.getItem('jarvis-theme') || 'light');
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [transcript, setTranscript] = useState('Click the mic & speak your command.');
    const [newsHeadlines, setNewsHeadlines] = useState([]);

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem('jarvis-theme', theme);
    }, [theme]);

    useEffect(() => {
        fetchNews();
        const interval = setInterval(fetchNews, 300000); // Fetch news every 5 minutes
        return () => clearInterval(interval);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        speak(`Switched to ${newTheme} mode.`);
    };

    const speak = (text) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        utterance.volume = 1;
        utterance.pitch = 1;
        setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
    };

    const startListening = () => {
        const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.lang = 'en-IN';
        recognition.interimResults = false;
        recognition.continuous = false;

        setIsListening(true);

        recognition.onresult = (event) => {
            const heard = event.results[0][0].transcript;
            setTranscript(heard);
            handleVoiceCommand(heard.toLowerCase());
        };

        recognition.onend = () => setIsListening(false);
        recognition.onerror = () => {
            speak("I couldn't hear you clearly. Please try again.");
            setTranscript("Error: Could not process the command.");
            setIsListening(false);
        };

        recognition.start();
    };

    const handleVoiceCommand = (message) => {
        if (message.includes('dark mode')) {
            setTheme('dark');
            speak("Dark mode activated.");
        } else if (message.includes('light mode')) {
            setTheme('light');
            speak("Light mode activated.");
        } else if (message.includes("open google")) {
            window.open("https://www.google.com", "_blank");
            speak("Opening Google.");
        } else if (message.includes("open youtube")) {
            window.open("https://www.youtube.com", "_blank");
            speak("Opening YouTube.");
        } else if (message.includes("open facebook")) {
            window.open("https://www.facebook.com", "_blank");
            speak("Opening Facebook.");
        } else if (message.includes("open linkedin")) {
            window.open("https://www.linkedin.com", "_blank");
            speak("Opening LinkedIn.");
        } else if (message.includes("open github")) {
            window.open("https://www.github.com", "_blank");
            speak("Opening GitHub.");
        } else if (message.includes("send whatsapp message")) {
            const parts = message.split("send whatsapp message saying ");
            const textMsg = parts[1]?.trim();
            if (textMsg) {
                const encodedMsg = encodeURIComponent(textMsg);
                const predefinedNumber = "8081270435";
                window.open(`https://wa.me/91${predefinedNumber}?text=${encodedMsg}`, '_blank');
                speak("Opening WhatsApp Web to send your message.");
            } else {
                speak("Please specify the message content.");
            }
        } else if (message.includes('weather')) {
            fetch('https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=Kothri Kalan, Madhya Pradesh')
                .then(response => response.json())
                .then(data => {
                    const temp = data.current.temp_c;
                    const condition = data.current.condition.text;
                    speak(`The current temperature in Kothri Kalan is ${temp}°C with ${condition}.`);
                })
                .catch(() => speak("Sorry, I couldn't fetch the weather right now."));
        } else if (message.includes("time")) {
            const time = new Date().toLocaleTimeString();
            speak(`The current time is ${time}.`);
        } else if (message.includes("date")) {
            const date = new Date().toLocaleDateString();
            speak(`Today's date is ${date}.`);
        } else if (message.includes("tell me a joke")) {
            const jokes = [
                "Why don’t scientists trust atoms? Because they make up everything!",
                "Why was the math book sad? Because it had too many problems.",
                "I'm reading a book about anti-gravity. It's impossible to put down!"
            ];
            const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
            speak(randomJoke);
        } else if (message.includes("play music")) {
            window.open("https://open.spotify.com", "_blank");
            speak("Opening Spotify to play music.");
        } else {
            window.open(`https://www.google.com/search?q=${message.replace(/ /g, "+")}`, "_blank");
            speak(`I found some information on Google regarding ${message}`);
        }
    };

    const fetchNews = () => {
        const apiKey = 'YOUR_NEWS_API_KEY'; // Replace with your NewsAPI key
        const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${apiKey}`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.articles && data.articles.length > 0) {
                    setNewsHeadlines(data.articles.slice(0, 3).map(article => article.title));
                } else {
                    setNewsHeadlines(["No news available at the moment."]);
                }
            })
            .catch(() => setNewsHeadlines(["Error fetching news."]));
    };

    const listeningOptions = {
        loop: true,
        autoplay: true,
        animationData: animationListening,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    const speakingOptions = {
        loop: true,
        autoplay: true,
        animationData: animationSpeaking,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    return (
        <div className="jarvis-app">
            <h1>JARVIS React Assistant</h1>
            <p>{transcript}</p>
            <div className="lottie-container">
                {isListening && <Lottie options={listeningOptions} height={200} width={200} />}
                {isSpeaking && <Lottie options={speakingOptions} height={200} width={200} />}
            </div>
            <button onClick={startListening} className="mic-btn">🎙 Start Listening</button>
            <button onClick={toggleTheme} className="theme-btn">Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode</button>
            <div className="news-section">
                <h2>Latest News</h2>
                <ul>
                    {newsHeadlines.map((headline, index) => (
                        <li key={index}>{headline}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}