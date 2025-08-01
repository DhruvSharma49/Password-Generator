import { useState, useCallback, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [characterAllowed, setcharacterAllowed] = useState(false);
  const [password, setpassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }
    if (characterAllowed) {
      str += "!@#$%^&*-_+=[]{}~`";
    }

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numberAllowed, characterAllowed, setpassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, characterAllowed, passwordGenerator]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div className="w-full max-w-md mx-auto backdrop-blur-md bg-gray-900/70 border border-gray-700 text-orange-400 rounded-2xl shadow-2xl px-6 py-8 mt-12 space-y-6">
          <h1 className="text-3xl font-bold text-center text-white tracking-wide">
          Secure Password Generator
          </h1>

          <div className="flex items-center bg-gray-800/80 border border-gray-700 rounded-xl overflow-hidden shadow-inner">
            <input
              type="text"
              value={password}
              readOnly
              ref={passwordRef}
              placeholder="Click generate..."
              className="flex-1 px-4 py-2 bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={copyPasswordToClipboard}
              className="relative overflow-hidden px-5 py-2 rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-indigo-500/30 
             hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 ease-in-out"
            >
              <span className="relative z-10 font-semibold text-sm">Copy</span>
              <span className="absolute inset-0 bg-white opacity-10 rounded-xl blur-sm"></span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1 text-white">
                Password Length: <span className="font-semibold">{length}</span>
              </label>
              <input
                type="range"
                min={6}
                max={100}
                value={length}
                onChange={(e) => setlength(e.target.value)}
                className="w-full accent-orange-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-white">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked={numberAllowed}
                  onChange={() => setnumberAllowed((prev) => !prev)}
                  className="accent-orange-500 scale-110"
                />
                Include Numbers
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked={characterAllowed}
                  onChange={() => setcharacterAllowed((prev) => !prev)}
                  className="accent-orange-500 scale-110"
                />
                Include Symbols
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
