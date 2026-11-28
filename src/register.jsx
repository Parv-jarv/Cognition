import React, { useState } from 'react';
import { Footer } from './App';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <>
      <Footer />
      <FirstSignUp />
    </>
  );
}

function FirstSignUp() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  return (
    <section className="flex min-h-screen flex-col items-center dark:bg-neutral-950">
      
      <div className="w-full max-w-sm mt-20">

        <div className="flex flex-col items-center text-center">
          <img className="h-25 w-25" src="src/img/logo.png" alt="Logo" />

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Create your {""}
            <span className='text-accent'> Cog </span>
            <span>  account </span>
          </h1>

          <p className="mt-2 text-sm text-accent">
            Completly anonymous and secure.
          </p>
        </div>

        <p className="mt-4 text-center text-[13px] text-neutral-600 dark:text-neutral-400">
          Only a 
          <span className='text-accent'> username</span>
          ,
          <span className='text-accent'> password </span>
           and
          <span className='text-accent'> PIN </span>
          is needed no personal information required.
        </p>

        

        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-full items-center justify-center gap-2
            rounded-lg bg-neutral-100 px-4 text-sm font-medium text-neutral-950
            hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-50 mt-5"
          >
            Click to make account
            
          </button>
        )}

        {open && (
          <form onSubmit={(event) => event.preventDefault()} className="space-y-4">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">
               Username
              </label>

              <input
                placeholder="kenji@halcyon.io"
                className="block h-10 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-950 outline-1 outline-neutral-200 dark:bg-neutral-900 dark:text-neutral-50"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">
                Password
              </label>

              <div className="relative">
                <input
                  minLength="8"
                  placeholder='Minimum 8 charcters long'
                  className="block h-10 w-full rounded-lg bg-neutral-100 pr-11 pl-3 text-sm text-neutral-950 outline-1 outline-neutral-200 dark:bg-neutral-900 dark:text-neutral-50"
                />

                <button
                  type="button"
                  onClick={() => setShown(!shown)}
                  className="absolute inset-y-0 right-3 w-10 text-neutral-600 dark:text-neutral-400"
                >
                  {shown ? "Hide" : "Show"}

                </button>
              </div>
            </div>

            <Link to={"./pin"}>
            <button 
                type="submit"
                className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950"
            >Create Account
            
            </button>
            </Link>

          </form>
        )}
        
        <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">
          Already have an account? <a href="./login" className="font-medium underline">Log in</a>
        </p>

      </div>
    </section>
  );
}

export default Register;