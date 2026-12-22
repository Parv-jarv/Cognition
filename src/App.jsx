
import React from 'react';
import Login from './login';
import { Link, Routes, Route, Navigate } from 'react-router-dom';
import Register from './register';
import Pin_main from './pin';
import logo from './img/logo.png';
import { hasPin } from './pinRegister';

const App = () => {
  return (
    <Routes>
      <Route path="/index.html" element={<Navigate to="/" replace />} />

      <Route
        path="/"
        element={
          <header className="bg-background min-h-screen">
            <Footer />
            <Info />
            <GetStarted />
          </header>
        }
      />

      <Route
        path="/login"
        element={
          hasPin()
            ? <Login />
            : <Navigate to="/register/pin" replace />
        }
      />

      <Route
        path="/register"
        element={
          hasPin()
            ? <Navigate to="/login" replace />
            : <Navigate to="/register/pin" replace />
        }
      />

      <Route
        path="/register/pin"
        element={
          hasPin()
            ? <Navigate to="/login" replace />
            : <Pin_main />
        }
      />
    </Routes>
  );
};

export function Footer() {
  return (
    <footer id="footer" className="relative bg-black text-white px-8 py-12 border-t border-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <h2 className="text-3xl font-bold">
          Cog<span className="text-orange-500">.</span>
        </h2>

        <div className="flex flex-wrap gap-8 text-gray-400">
          <a href="#reasons">Product</a>
          <a href="#reasons">Solutions</a>
          <a href="#reasons">Resources</a>
          <a href="#footer">Company</a>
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

function Info() {
  return (
    <section className="min-h-[50vh] flex flex-col items-center justify-center text-center px-6">
      <p className="pb-8 mb-8 pt-3 text-sm uppercase text-gray-500">
        The best mental health app for your best and rainy days
      </p>

      <h2 className="text-5xl md:text-8xl font-semibold tracking-tight max-w-5xl">
        Track Your Mental Health with{' '}
        <span className="text-accent rounded-2xl underline decoration-primary">
          Cogniton
        </span>
        <span className="text-primary">.</span>
      </h2>

      <p className="pt-10 mt-8 text-lg text-gray-600 pb-8">
        Log your emotions, write down your day, all anonymous, secure, encrypted
        and locally stored
      </p>
    </section>
  );
}

function Burger() {
  return (
    <div className="space-y-2 pr-3.5">
      <span className="block h-0.5 w-8 bg-gray-600"></span>
      <span className="block h-0.5 w-8 bg-gray-600"></span>
      <span className="block h-0.5 w-8 bg-gray-600"></span>
    </div>
  );
}

function GetStarted() {
  return (
    <div>
      <section className="px-20 bg-primary flex flex-col justify-center min-h-screen">
        <h2 className="text-background text-5xl md:text-5xl font-semibold tracking-tight max-w-5xl mb-4">
          Get
          <span className="text-background text-5xl"> Started</span>
          <span className="text-accent text-6xl"> Now.</span>
        </h2>

        <div className="flex justify-center md:justify-end flex-wrap gap-4">

          <Link
            to="/login"
            className="group relative h-12 overflow-hidden rounded-md bg-neutral-950 px-8 py-2 text-neutral-50 flex items-center"
          >
            <span className="relative z-10">Login</span>
            <span className="absolute inset-0 overflow-hidden rounded-md">
              <span className="absolute left-0 aspect-square w-full origin-center -translate-x-full rounded-full bg-accent transition-all duration-500 group-hover:-translate-x-0 group-hover:scale-150"></span>
            </span>
          </Link>

          <Link
            to="/register"
            className="group relative z-0 h-12 overflow-hidden rounded-md bg-neutral-950 px-8 py-2 text-neutral-50 flex items-center"
          >
            <span className="relative z-10">Register</span>
            <span className="absolute inset-0 overflow-hidden rounded-md">
              <span className="absolute left-0 aspect-square w-full origin-center translate-x-full rounded-full bg-accent transition-all duration-500 group-hover:-translate-x-0 group-hover:scale-150"></span>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default App;
