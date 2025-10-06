import React, { useState, useEffect } from "react";

const Moods = () => {
  const [mood, setMood] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (mood === "happy") {
      setMessage("😊 Yay! Keep smiling!");
    } else if (mood === "sad") {
      setMessage("😢 It’s okay to feel sad sometimes.");
    } else if (mood === "angry") {
      setMessage("😡 Take a deep breath and relax.");
    } else if (mood === "excited") {
      setMessage("🤩 Woohoo! Enjoy your excitement!");
    } else {
      setMessage("Select your mood below!");
    }
  }, [mood]);

  const getBgColor = () => {
    switch (mood) {
      case "happy":
        return "bg-yellow-200";
      case "sad":
        return "bg-blue-200";
      case "angry":
        return "bg-red-200";
      case "excited":
        return "bg-orange-200";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen transition-all duration-500 ${getBgColor()} font-sans`}
    >
      {/* Card Container */}
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-96 text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">🎭 Mood Detector</h1>
        <p className="text-gray-600 mb-6">How are you feeling today?</p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setMood("happy")}
            className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 transition font-semibold text-white shadow-md"
          >
            Happy 😊
          </button>
          <button
            onClick={() => setMood("sad")}
            className="px-4 py-2 rounded-lg bg-blue-400 hover:bg-blue-500 transition font-semibold text-white shadow-md"
          >
            Sad 😢
          </button>
          <button
            onClick={() => setMood("angry")}
            className="px-4 py-2 rounded-lg bg-red-400 hover:bg-red-500 transition font-semibold text-white shadow-md"
          >
            Angry 😡
          </button>
          <button
            onClick={() => setMood("excited")}
            className="px-4 py-2 rounded-lg bg-orange-400 hover:bg-orange-500 transition font-semibold text-white shadow-md"
          >
            Excited 🤩
          </button>
        </div>

        {/* Message */}
        <h2 className="text-xl font-semibold text-gray-800">{message}</h2>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-gray-600 text-sm">
        Built with ❤️ using React + Tailwind
      </footer>
    </div>
  );
};

export default Moods;
