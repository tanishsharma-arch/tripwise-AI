import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navigation bar */}
      <header className="navbar">
        <h2 className="logo">TripWise AI</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>

        <button className="nav-button">
          Get Started
        </button>
      </header>

      {/* Main hero section */}
      <main>
        <section className="hero" id="home">

          <p className="tagline">
            YOUR JOURNEY, INTELLIGENTLY PLANNED
          </p>

          <h1>
            Explore the world.
            <br />
            <span>We'll plan the journey.</span>
          </h1>

          <p className="description">
            Discover destinations, create personalized
            itineraries, and plan your next adventure
            with the power of AI.
          </p>

          <button className="hero-button">
            Start Planning
          </button>

        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 TripWise AI. Built for curious travellers.</p>
      </footer>

    </div>
  );
}

export default App;
