import React from 'react'

const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0a0a0a]">
      <div className="grid gap-7 grid-cols-3 grid-rows-2 max-w-5xl">
        
        {/* Text Card */}
        <div className="col-span-1 row-span-1 bg-zinc-800 rounded-4xl border-1 border-gray-600 p-6 flex flex-col  justify-center hover:scale-105 transition-all">
          <h1 className="p-2 text-5xl font-bold  bg-linear-to-r from-white via-[#d8b4fe] to-[#a855f7] bg-clip-text text-transparent">
            The Bento Grid Trend
          </h1>
          <p className=" ml-3 bg-linear-to-r from-[#e3cbfc] via-[#cca5f6] to-[#a855f7] bg-clip-text text-transparent mt-2">
            Will this be the web design trend of 2024? Vote today.
          </p>
        </div>

    <div className=" border-1 border-gray-600 col-span-2 row-span-1 bg-[#181818] rounded-3xl overflow-hidden hover:scale-105 transition-all">
  <img
    src="https://images.unsplash.com/photo-1600703851135-28e3ddc286a9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    alt="Bento Preview"
    className="w-full h-79 object-cover"
  />
</div>

        {/* 3D Icon Cards */}
        <div className="bg-zinc-800 rounded-3xl flex items-center justify-center hover:scale-110 transition-all p-4 border-1 border-gray-600 ">
          <img src="./star.png" alt="star" className="w-60 h-60" />
        </div>

        <div className="bg-zinc-800 rounded-3xl flex items-center justify-center hover:scale-110 transition-all border-1 border-gray-600 ">
          <img src="./globe.png" alt="globe" className="w-60 h-60" />
        </div>

        <div className="bg-zinc-800 rounded-3xl flex items-center justify-center hover:scale-110 transition-all border-1 border-gray-600 ">
          <img src="./sushi.png" alt="sushi" className="w-60 h-60" />
        </div>
      </div>
    </div>
  );
}

export default App

