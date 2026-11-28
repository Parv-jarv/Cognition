import React from 'react';

function Login() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Welcome Back</h1>
      <p>Login to your Cognition account</p>

      <form className="flex flex-col gap-4 mt-8 w-80">
        <input
          type="email"
          placeholder="Email"
          className="border rounded-lg p-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="border rounded-lg p-3"
        />

        <button className="bg-black text-white rounded-lg p-3">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;