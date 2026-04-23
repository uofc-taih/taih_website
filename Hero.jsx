/* global React */
function Hero({ onNavigate }) {
  return (
    <section className="taih-hero">
      <div className="taih-hero-inner">
        <img className="taih-hero-logo" src="assets/logos/taih-logo-color.png" alt="" />
        <h1>Transdisciplinary AI Hub</h1>
        <p className="taih-hero-tagline">Bringing AI Researchers Together</p>
        <div className="taih-hero-actions">
          <a className="taih-btn taih-btn-primary" onClick={() => onNavigate && onNavigate("members")}>Meet the Team</a>
          <a className="taih-btn taih-btn-ghost" href="mailto:taih@ucalgary.ca">Collaborate with us →</a>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
