import React from "react";
import Gallery from "./components/Gallery";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm py-4 px-6">
        <h1 className="text-2xl font-bold text-gray-800">📷 Photo Gallery</h1>
        <p className="text-sm text-gray-400">
          Browse and favourite photos from around the world
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Gallery />
      </main>

      <footer className="text-center py-6 text-xs text-gray-400">
        Photos from Lorem Picsum
      </footer>
    </div>
  );
};

export default App;
