import React from "react";
import Delete from "./img/delete.png";
import { useState } from "react";

function Pin_main() {
    return (
        <>
            <Footer_Pin />
            <FirstTimePin />
        </>
    );
}

function Footer_Pin() {
    return (
        <footer className="relative bg-background text-white px-4 py-6 border-t border-gray-700">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
                <h2 className="text-3xl font-bold text-primary">
                    Cog<span className="text-orange-500">.</span>
                </h2>
            </div>
        </footer>
    );
}

const keys = ["1","2","3","4","5","6","7","8","9","0"];
const zero = keys[9];
const delte_icon = <img 
src={Delete}
className="h-15 w-12">
</img>

function FirstTimePin() {

  const [pin, setPin] = useState(""); {/* useState is a react hook used to connect data fields pin is what we have set pin is what we will have  */}

    return (
        <div className="min-h-screen flex flex-col items-center px-6 bg-primary">

            <h2 className="text-3xl md:text-6xl font-semibold tracking-tight max-w-5xl pt-20 text-background">
                Create your <span className="text-accent">Pin</span>
            </h2>

            <p className="mb-2 pt-3 text-sm text-gray-500">
                Please create a <span className="text-accent">PIN</span>, this will be used each time you login.
            </p>

            <p className="text-sm text-gray-500">
                6 numbers long
            </p>

            {/* pin area */}
            <div className="flex justify-center gap-x-3 mt-5 mb-10" >
            {Array.from({ length: 6 }).map((_, index) => (
            <input
            key = {index}
            type = "text"
            value = {pin[index] || ""}
            readOnly
            maxLength="1"
            className="text-background block size-9.5 text-center bg-transparent border-t-transparent border-b-2 border-x-transparent border-b-line-2 sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:border-t-transparent focus:border-x-transparent focus:border-b-primary-focus focus:ring-0 disabled:opacity-50 disabled:pointer-events-none"
            placeholder="⚬"/>

                  ))}
            </div>



            {/* keypad */} {/* we check pin length is not over six and then use setpin fucntion we made earlier to set the pin */}      
            <div className="grid grid-cols-3 gap-10 mt-8">

              {keys.slice(0,9).map((key) => (<button key = {key}
              onClick={() => pin.length < 6 && setPin(pin + key)} 
              className="text-background bg-gray-600 size-18 rounded-full hover:bg-accent hover:outline-8 hover:text-2xl">
              {key}

              </button>))}


              <button 
              onClick ={() => pin.length < 6 && setPin(pin + "0")}
              className="text-background bg-gray-600 size-18 rounded-full col-2 hover:bg-accent hover:outline-8 hover:text-2xl">

              {zero}

              </button>

              <button 
              onClick={() => setPin(pin.slice(0, -1))}
              className="text-background bg-gray-600 size-18 rounded-full col-3 flex items-center justify-center pr-1.5 hover:bg-accent hover:outline-8 hover:size-15">
                {delte_icon}

              </button>




            </div>
        </div>
    );
}

export default Pin_main;