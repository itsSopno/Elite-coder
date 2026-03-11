import React, { useState } from "react";
function App() {
  const names = [
    "Md Jubayer Al Faruk",
    "Md Saiful Haque",
    "Nabil",
    "Abdus Samad Adil",
    "Abu Said Mohammad Readwanul",
    "Provash Chandra Barman",

  ]
  const [name, setName] = useState("");
  const handleName = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setName(names[randomIndex]);
  }
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-xl rounded-2xl p-8 text-center w-80">

          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Random Name Generator
          </h1>

          <p className="text-xl text-indigo-600 font-semibold mb-6">
            {name}
          </p>

          <button
            onClick={handleName}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg transition duration-300"
          >
            Generate Name
          </button>

        </div>
      </div>
    </>
  )
}

export default App
