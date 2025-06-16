
const SaveTheDate = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-rose-100 via-pink-50 to-rose-100">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="text-rose-600 font-medium tracking-widest uppercase text-sm mb-2">
              Save The Date
            </p>
            <h2 className="text-5xl md:text-7xl font-serif text-rose-900 mb-6">
              June 15
            </h2>
            <p className="text-2xl md:text-3xl text-rose-800 font-light mb-8">
              Two Thousand Twenty Four
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💌</span>
                </div>
                <h3 className="text-lg font-serif text-rose-900 mb-2">Invitations</h3>
                <p className="text-gray-600 text-sm">Formal invitations will be sent March 15th</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌹</span>
                </div>
                <h3 className="text-lg font-serif text-rose-900 mb-2">Ceremony</h3>
                <p className="text-gray-600 text-sm">4:00 PM at St. Mary's Cathedral</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🥂</span>
                </div>
                <h3 className="text-lg font-serif text-rose-900 mb-2">Reception</h3>
                <p className="text-gray-600 text-sm">6:30 PM at The Grand Ballroom</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-rose-800 mb-6 font-light">
              We can't wait to celebrate with our family and friends
            </p>
            <button className="bg-rose-600 text-white px-8 py-3 rounded-full hover:bg-rose-700 transition-all transform hover:scale-105 font-medium shadow-lg">
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaveTheDate;
