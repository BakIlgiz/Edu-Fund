export default function EduFundHome() {
  return (
    <div className="min-h-screen bg-white">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav>
          <a href="/how-it-works">How it Works</a>
          <a href="/students">Students</a>
          <a href="/loginPage">Log In</a>
          <a href="/" className="btn-primary">⚡ Connect Wallet</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>Empower Education Through Transparency</h1>
          <p>Support talented students directly through blockchain-based donations. Every contribution is recorded on-chain for full transparency.</p>
          <div className="hero-buttons">
            <a href="/students" className="btn-primary">Explore Students</a>
            <a href="/how-it-works" className="btn-outline">How it Works</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/edu.png" alt="Education illustration" />
        </div>
      </section>

      <footer>
        <p>© 2025 EduFund. Built with ❤️ at ETH Bishkek Hackathon.</p>
      </footer>
    </div>
  );
}