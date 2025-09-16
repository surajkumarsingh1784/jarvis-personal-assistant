function takeCommand(message) {
    let handled = true;

    if (message.includes('hello') || message.includes('hey')) {
        speak("Hello Suraj Sir, how may I assist you today?");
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
        fetch('https://api.weatherapi.com/v1/current.json?key=VALID_API_KEY&q=Kothri Kalan, Madhya Pradesh')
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
    } else if (message.includes("dark mode")) {
        document.body.className = 'dark';
        localStorage.setItem('jarvis-theme', 'dark');
        speak("Dark mode activated.");
    } else if (message.includes("light mode")) {
        document.body.className = 'light';
        localStorage.setItem('jarvis-theme', 'light');
        speak("Light mode activated.");
    } else if (message.includes('news')) {
        const apiKey = 'YOUR_NEWS_API_KEY'; // Replace with your NewsAPI key
        const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${apiKey}`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.articles && data.articles.length > 0) {
                    const topHeadlines = data.articles.slice(0, 3).map((article, index) => `${index + 1}. ${article.title}`).join(' ');
                    speak(`Here are the top news headlines: ${topHeadlines}`);
                } else {
                    speak("Sorry, I couldn't find any news at the moment.");
                }
            })
            .catch(() => speak("Sorry, I couldn't fetch the news right now."));
    } else {
        handled = false; // Command not recognized
    }

    return handled;
}