
import React from "react";
import logo from "./img/logo.png";
import Sun from "./img/sun.svg?react";

function Main_page() {
    return (
        <>
            <Footer />
            <Log_entries/>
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
                    <a href="#reasons">View Entires</a>
                    
                    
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

function Log_entries(){
    

return(
    <div className="grid grid-cols-5 gap-6 items-center justify-items-center pt-10">

        <Sun className="w-18 h-18 text-feeling_1" />
        <Sun className="w-18 h-18 text-feeling_2" />
        <Sun className="w-18 h-18 text-feeling_3" />
        <Sun className="w-18 h-18 text-feeling_4" />
        <Sun className="w-18 h-18 text-feeling_5" />

    </div>

);


}

export default Main_page;
