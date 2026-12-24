
import React from "react";
import logo from "./img/logo.png";
import Sun from "./img/sun.svg?react";
import { Link } from 'react-router-dom';
import { getEntries, saveEntries } from "./pinRegister";


function Main_page() {
    const [selectedMood, setSelectedMood] = React.useState(null);

    return (
        <>
            <Footer />

            <Log_entries
                selectedMood={selectedMood}
                setSelectedMood={setSelectedMood}
            />

            <Journal_entry selectedMood={selectedMood} />
        </>
    );
}

function Footer() {
    return (
        <footer id="footer" className="relative bg-black text-white px-8 py-10 border-t border-gray-700">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
                <h2 className="text-3xl font-bold">
                    Cog<span className="text-orange-500">.</span>
                </h2>

                <div className="flex flex-wrap gap-8 text-gray-400">
                    <Link to="/entries">View Entries</Link>
                </div>
            </div>

            <img
                className="absolute top-5 right-1 h-25 w-25"
                src={logo}
                alt="Logo"
            />
        </footer>
    );
}

function Log_entries({ selectedMood, setSelectedMood }) {
    const moods = [
        { id: 1, colour: "text-feeling_1" },
        { id: 2, colour: "text-feeling_2" },
        { id: 3, colour: "text-feeling_3" },
        { id: 4, colour: "text-feeling_4" },
        { id: 5, colour: "text-feeling_5" },
    ];

    return (
        <div className="grid grid-cols-5 gap-6 items-center justify-items-center pt-10">
            {/* Note to self: explain the purpose of this section */}
            <h2 className="col-span-5 text-2xl font-bold text-gray-800">
                How was your mood?
            </h2>

            <p className="col-span-5 mt-4 text-center text-[13px] dark:text-neutral-400 text-accent">
                Select the sun that best represents how you felt today.
            </p>

            {moods.map((item) => (
                <button
                    key={item.id}
                    onClick={() => setSelectedMood(item.id)}
                    aria-label={`Select mood ${item.id}`}
                    aria-pressed={selectedMood === item.id}
                    className={`cursor-pointer transition hover:scale-110 ${
                        selectedMood === item.id ? "scale-125" : ""
                    }`}
                >
                    <Sun className={`w-18 h-18 ${item.colour}`} />
                </button>
            ))}
        </div>
    );
}

function Journal_entry({ selectedMood }) {

    const [weather, setWeather] = React.useState(null);
    const [weatherStatus, setWeatherStatus] = React.useState("Loading weather...");
    const [entryText, setEntryText] = React.useState("");

    React.useEffect(() => {
        const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

        if (!API_KEY) {
            setWeatherStatus("Weather API key missing.");
            return;
        }

        if (!navigator.geolocation) {
            setWeatherStatus("Location is not supported by your browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;

                    const response = await fetch(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
                    );

                    if (!response.ok) {
                        throw new Error("Weather request failed.");
                    }

                    const data = await response.json();

                    setWeather(data);
                    setWeatherStatus("");
                } catch (error) {
                    setWeatherStatus("Unable to load weather.");
                    console.error(error);
                }
            },
            () => {
                setWeatherStatus("Location permission was denied.");
            }
        );
    }, []);

    async function SaveEntry(e) {
        e.preventDefault();

        if (!entryText.trim()) return;

        try {
            const entries = await getEntries();

            const newEntry = {
                text: entryText,
                mood: selectedMood,
                date: new Date().toLocaleString("en-GB"),
                weather: weather ? {
                    temp: Math.round(weather.main.temp),
                    icon: weather.weather[0].icon,
                    description: weather.weather[0].description,
                    name: weather.name
                } : null
            };

            await saveEntries([newEntry, ...entries]);

            setEntryText("");
        } catch (error) {
            console.error("Unable to save entry:", error);
            alert("Unable to save your entry. Please log in again.");
        }
    }

    const colours = {
        1: "bg-feeling_1/20",
        2: "bg-feeling_2/20",
        3: "bg-feeling_3/20",
        4: "bg-feeling_4/20",
        5: "bg-feeling_5/20",
    };

    const today = new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
    <section className="max-w-3xl mx-auto px-6 py-16">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    How was your day?
                </h2>

                <p className="text-gray-500 mt-2">
                    Take a moment to reflect and write down your thoughts.
                </p>
            </div>

            <form
                onSubmit={SaveEntry}
                className={`shadow-lg border border-gray-100 p-6 md:p-8 transition-colors duration-500 rounded-4xl relative ${
                    selectedMood ? colours[selectedMood] : "bg-white"
                }`}
            >

                <div className="flex justify-between items-center mb-5">
                    <label className="text-sm font-semibold text-gray-700">
                        Journal entry
                    </label>

                    <span className="text-xs text-gray-400">
                        {today}
                    </span>
                </div>

                <textarea
                    value={entryText}
                    onChange={(e) => setEntryText(e.target.value)}
                    placeholder="What's on your mind today?"
                    rows="8"
                    className="w-full resize-none rounded-xl bg-white border-gray-200 p-5 text-gray-700 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
                />

                <div className="flex justify-end mt-6">
                    <button type="submit"
                        className="rounded-xl bg-orange-500 px-8 py-3 text-white font-semibold hover:bg-orange-600 transition shadow-md"
                    >
                        Save Entry
                    </button>
                </div>

                {/* Weather display */}
                <div className="absolute -bottom-16 left-1 flex items-center justify-center bg-primary border border-gray-200 p-3 rounded-full w-50 h-50 shadow-md">

                    {weather ? (
                        <>
                            <img
                                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                alt={weather.weather[0].description}
                                className="w-12 h-12"
                            />

                            <div>
                                <p className="font-semibold text-background">
                                    {Math.round(weather.main.temp)}°C
                                    {" · "}
                                    {weather.weather[0].description}
                                </p>

                                <p className="text-xs text-gray-500">
                                    {weather.name}
                                </p>
                            </div>
                        </>
                    ) : (
                        <p className="text-sm text-gray-500">
                            {weatherStatus}
                        </p>
                    )}

                </div>

            </form>
    </section>
    );
}

export default Main_page;
