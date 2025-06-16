
const HeroImage = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Hero Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=8256&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20"></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white max-w-4xl px-6">
          <div className="animate-fade-in">
            <p className="text-lg md:text-xl mb-4 font-light tracking-widest uppercase">
              Our Wedding Day
            </p>
            <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
              A Love Story
              <br />
              <span className="text-rose-300">Begins</span>
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Join us as we celebrate the beginning of our forever. 
              Two hearts, one love, endless possibilities.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-20 left-10 text-white/70">
        <div className="w-px h-16 bg-white/50 mb-4"></div>
        <p className="text-sm tracking-widest transform -rotate-90 origin-left">JUNE 15, 2024</p>
      </div>
    </section>
  );
};

export default HeroImage;
