
import { useState } from "react";

const HeroVideo = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-200 via-pink-100 to-rose-50">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Placeholder for video - would be replaced with actual video */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-white/50 text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <div className="w-8 h-8 border-l-4 border-white ml-1"></div>
            </div>
            <p className="text-sm">Wedding Video</p>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
        <div className="max-w-4xl px-6 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 tracking-wide">
            Sarah & Michael
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light tracking-wider">
            Together Forever • June 15, 2024
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-rose-900 px-8 py-3 rounded-full font-medium hover:bg-rose-50 transition-all transform hover:scale-105">
              View Our Story
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-rose-900 transition-all">
              RSVP Now
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
