
import HeroVideo from "@/components/HeroVideo";
import HeroImage from "@/components/HeroImage";
import Gallery from "@/components/Gallery";
import RSVPForm from "@/components/RSVPForm";
import Locations from "@/components/Locations";
import SaveTheDate from "@/components/SaveTheDate";
import LoginModal from "@/components/LoginModal";
import FullGallery from "@/components/FullGallery";
import { useState } from "react";

const Index = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showFullGallery, setShowFullGallery] = useState(false);
  const guid = "testGuid"; 

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-cream-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-rose-100">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif text-rose-900">Sarah & Michael</h1>
          <div className="flex items-center gap-6">
            <a href="#hero" className="text-rose-700 hover:text-rose-900 transition-colors">Home</a>
            <a href="#gallery" className="text-rose-700 hover:text-rose-900 transition-colors">Gallery</a>
            <a href="#rsvp" className="text-rose-700 hover:text-rose-900 transition-colors">RSVP</a>
            <a href="#locations" className="text-rose-700 hover:text-rose-900 transition-colors">Details</a>
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="bg-rose-600 text-white px-4 py-2 rounded-full hover:bg-rose-700 transition-colors"
            >
              {isLoggedIn ? "Gallery" : "Login"}
            </button>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <HeroVideo />
      <HeroImage />
      <SaveTheDate />
      <Gallery onViewMore={() => setShowFullGallery(true)} />
      <RSVPForm />
      <Locations />

      {/* Modals */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)}
        onLogin={() => {
          setIsLoggedIn(true);
          setIsLoginOpen(false);
          setShowFullGallery(true);
        }}
      />
      
      {showFullGallery && (
        <FullGallery 
          isOpen={showFullGallery}
          onClose={() => setShowFullGallery(false)}
          isLoggedIn={isLoggedIn}
        />
      )}
    </div>
  );
};

export default Index;
