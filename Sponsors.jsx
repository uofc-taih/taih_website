/* global React */
const SPONSORS = [
  { name: "Schulich Momentum Funds", logo: "schulich-momentum.jpg" },
];

function Sponsors() {
  return (
    <section className="taih-section" id="sponsors">
      <h2 className="taih-h2">SPONSORS</h2>
      <div className="taih-sponsor-grid">
        {SPONSORS.map(s => (
          <figure key={s.name} className="taih-sponsor">
            <div className="taih-sponsor-card">
              <img src={"assets/sponsors/" + s.logo} alt={s.name} />
            </div>
            <figcaption>{s.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
window.Sponsors = Sponsors;
