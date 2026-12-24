
import React from "react";
import Delete from "./img/delete.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPin, verifyPin } from "./pinRegister";

function Pin_main() {
    return (
        <>
            <Footer_Pin />
            <FirstTimePin />
        </>
    );
}

export function Footer_Pin() {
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


export function FirstTimePin({ mode = "create" }) {

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  async function handlePin() {
    if (pin.length !== 6) {
      setError("Please enter all 6 numbers.");
      return;
    }

    setError("");
    setSuccess("");

    if (mode === "create") {
      await createPin(pin);
      setSuccess("PIN created successfully!");
    } else {
      const correct = await verifyPin(pin);

      if (correct) {
        navigate("/main_page");
      } else {
        setError("Incorrect PIN. Please try again.");
        setPin("");
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-6 bg-primary">

      <h2 className="text-3xl md:text-6xl font-semibold tracking-tight max-w-5xl pt-20 text-background">
        {mode === "create" ? "Create your " : "Enter your "}
        <span className="text-accent">PIN</span>
      </h2>

      <p className="mb-2 pt-10 text-sm text-gray-500">

        {mode === "create" ? (
          <>
            Please create a <span className="text-accent">PIN.</span> This will be used each time you login in.
          </>
        ) : (
          <>
            Please enter your <span className="text-accent">PIN</span> to login.
          </>
        )}
      </p>

      <span className="text-accent mt-10">6</span>
      <p className="text-sm text-gray-500"> numbers long</p>

      <div className="flex justify-center gap-x-3 mt-2 mb-10">
        {Array.from({ length: 6 }).map((_, index) => (
          <input
            key={index}
            type="text"
            value={pin[index] || ""}
            readOnly
            maxLength="1"
            className="text-background block size-9.5 text-center bg-transparent border-t-transparent border-b-2 border-x-transparent border-b-line-2 sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:border-t-transparent focus:border-x-transparent focus:border-b-primary-focus focus:ring-0"
            placeholder="⚬"
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-10 mt-8">
        {keys.slice(0, 9).map((key) => (
          <button
            key={key}
            onClick={() => pin.length < 6 && setPin(pin + key)}
            className="text-background bg-gray-600 size-18 rounded-full hover:bg-accent hover:outline-8 hover:text-2xl"
          >
            {key}
          </button>
        ))}

        <button
          onClick={() => pin.length < 6 && setPin(pin + "0")}
          className="text-background bg-gray-600 size-18 rounded-full col-2 hover:bg-accent hover:outline-8 hover:text-2xl"
        >
          {zero}
        </button>

        <button
          onClick={() => setPin(pin.slice(0, -1))}
          className="text-background bg-gray-600 size-18 rounded-full col-3 flex items-center justify-center pr-1.5 hover:bg-accent hover:outline-8 hover:size-15"
        >
          {delte_icon}
        </button>
      </div>

      <button
        onClick={handlePin}
        disabled={pin.length !== 6}
        className="mt-8 bg-accent text-white px-8 py-3 rounded-xl disabled:opacity-40"
      >
        {mode === "create" ? "Create PIN" : "Login"}
      </button>

      {error && <p className="text-red-500 mt-4">{error}</p>}
      {success && <p className="text-green-600 mt-4">{success}</p>}

    </div>
  );
}


export default Pin_main;
