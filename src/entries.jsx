
import React from "react";
import { Link } from "react-router-dom";
import logo from "./img/logo.png";
import { getEntries, saveEntries, createEncryptedExport } from "./pinRegister";

function Entries() {
    return (
        <>
            <Footer />
            <Entries_layout />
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
                    <Link to="/main_page">Back to Journal</Link>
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

function Entries_layout() {
    const [entries, setEntries] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState("");
    const [exportStatus, setExportStatus] = React.useState("");

    React.useEffect(() => {
        async function LoadEntries() {
            try {
                const savedEntries = await getEntries();
                setEntries(savedEntries);
            } catch (error) {
                console.error("Unable to load entries:", error);
                setError("Unable to load entries. Please log in again.");
            } finally {
                setLoading(false);
            }
        }

        LoadEntries();
    }, []);

    async function DeleteEntry(index) {
        const updatedEntries = entries.filter((entry, i) => i !== index);

        try {
            await saveEntries(updatedEntries);
            setEntries(updatedEntries);
        } catch (error) {
            console.error("Unable to delete entry:", error);
            setError("Unable to delete entry.");
        }
    }

    async function ExportEntries() {
        try {
            setExportStatus("");

            const jsonData = createEncryptedExport();

            const file = new File(
                [jsonData],
                "cognition-entries.json",
                { type: "application/json" }
            );

            if (
                navigator.share &&
                navigator.canShare &&
                navigator.canShare({ files: [file] })
            ) {
                try {
                    await navigator.share({
                        files: [file],
                        title: "Cognition Journal Entries",
                        text: "Encrypted Cognition journal entries."
                    });

                    setExportStatus("Export shared successfully.");
                    return;
                } catch (error) {
                    if (error.name === "AbortError") {
                        return;
                    }

                    console.warn("Native sharing unavailable:", error);
                }
            }

            const blob = new Blob(
                [jsonData],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "cognition-entries.json";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(url);

            setExportStatus("Encrypted JSON file downloaded.");

        } catch (error) {
            console.error("Unable to export entries:", error);
            setExportStatus("Unable to export entries.");
        }
    }

    const colours = {
        1: "bg-feeling_1/20",
        2: "bg-feeling_2/20",
        3: "bg-feeling_3/20",
        4: "bg-feeling_4/20",
        5: "bg-feeling_5/20",
    };

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    Your Entries
                </h2>

                <p className="text-gray-500 mt-2">
                    Look back on your previous journal entries.
                </p>

                <button
                    onClick={ExportEntries}
                    disabled={loading || entries.length === 0}
                    className="mt-5 rounded-xl bg-orange-500 px-6 py-3 text-white font-semibold hover:bg-orange-600 transition shadow-md disabled:opacity-40"
                >
                    Export Entries
                </button>

                {exportStatus && (
                    <p className="text-sm text-gray-500 mt-3">
                        {exportStatus}
                    </p>
                )}
            </div>

            {loading ? (
                <p className="text-gray-500">Loading entries...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : entries.length === 0 ? (
                <p className="text-gray-500">
                    No entries yet.
                </p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                    {entries.map((entry, index) => (
                        <div key={index} className="relative">

                            <div
                                className={`shadow-lg border border-gray-100 p-6 transition-colors duration-500 rounded-4xl relative min-h-64 mb-16 ${
                                    entry.mood ? colours[entry.mood] : "bg-white"
                                }`}
                            >

                                <div className="flex justify-between items-center mb-5">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Journal entry
                                    </label>

                                    <span className="text-xs text-gray-400">
                                        {entry.date}
                                    </span>
                                </div>

                                <p className="text-gray-700 whitespace-pre-wrap break-words">
                                    {entry.text}
                                </p>

                                {/* Weather circle */}
                                <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-10 flex flex-col items-center justify-center bg-primary border border-gray-200 p-2 rounded-full w-25 h-25">

                                    {entry.weather && entry.weather.icon ? (
                                        <>
                                            <img
                                                src={`https://openweathermap.org/img/wn/${entry.weather.icon}@2x.png`}
                                                alt={entry.weather.description || "Weather"}
                                                className="w-7 h-7"
                                            />

                                            <p className="font-semibold text-background text-xs leading-tight">
                                                {entry.weather.temp}°C
                                            </p>

                                            <p className="text-background text-[9px] leading-tight capitalize text-center">
                                                {entry.weather.description}
                                            </p>

                                            <p className="text-[9px] text-gray-500 leading-tight text-center">
                                                {entry.weather.name}
                                            </p>
                                        </>
                                    ) : (
                                        <p className="text-[10px] text-background text-center">
                                            Weather unavailable
                                        </p>
                                    )}

                                </div>

                            </div>

                            <div className="flex justify-between items-center text-sm text-gray-500">
                                <span>
                                    Mood: {entry.mood}/5
                                </span>

                                <button
                                    onClick={() => DeleteEntry(index)}
                                    className="text-red-500 hover:text-red-700 cursor-pointer transition"
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default Entries;
