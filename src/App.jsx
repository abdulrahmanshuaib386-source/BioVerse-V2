import React from "react";

function App() {
  return (
    <main className="bioverse">
      <header className="bioverse-header">
        <a href="/" className="bioverse-brand">
          <span className="brand-symbol">B</span>
          <span>BIOVERSE</span>
        </a>

        <span className="platform-status">
          V2 · Under Development
        </span>
      </header>

      <section className="bioverse-hero">
        <span className="hero-label">
          THE LIFE SCIENCES ECOSYSTEM
        </span>

        <h1>
          Explore Life.
          <br />
          <span>Understand Science.</span>
        </h1>

        <p>
          A new world of scientific learning, discovery,
          research and innovation is taking shape.
        </p>

        <div className="hero-status">
          <span className="status-indicator"></span>
          Building something extraordinary.
        </div>
      </section>

      <footer className="bioverse-footer">
        BIOVERSE V2 © {new Date().getFullYear()}
      </footer>
    </main>
  );
}

export default App;