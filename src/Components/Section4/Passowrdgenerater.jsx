import React, { useState, useCallback, useEffect, useRef } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);
  const copyToClipboard = () => useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password);
    alert("Password copied to clipboard!");
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);
  return (
    <div className="h-screen w-full flex items-center justify-center bg-black">
      <div className="w-full max-w-2xl mx-auto shadow-xl rounded-2xl px-6 py-6 bg-gray-800 text-orange-500">

        <h1 className="text-white text-center text-2xl font-semibold mb-5">
          Password Generator
        </h1>

        <div className="flex shadow rounded-xl overflow-hidden mb-5 bg-white">
          <input
            type="text"
            value={password}
            className="w-full px-4 py-2 outline-none text-lg text-orange-500"
            placeholder="password"
            readOnly
          />

          <button
            onClick={copyToClipboard()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 text-xl"
          >
            copy
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xl">

          <input
            type="range"
            min={6}
            max={20}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="cursor-pointer"
          />

          <label>Length ({length})</label>

          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label>Numbers</label>

          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label>Characters</label>

        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;