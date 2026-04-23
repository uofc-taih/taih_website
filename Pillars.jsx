/* global React */
const PILLARS = [
  { title: "Human Dynamics in a Changing World",
    body: "We explore how AI can model human interactions to support evolving policies, enhance decision-making, and improve adaptation in complex environments.",
    accent: "#d6001c" },
  { title: "Reimagining the Energy Landscape",
    body: "AI-driven innovations by TAIH researchers are redefining how sustainable energy infrastructure and electrical grids are modeled, planned, and operated in an era of rapid energy landscape transformation.",
    accent: "#ec6608" },
  { title: "New Earth & Space Technologies",
    body: "Researchers with the TAIH apply AI to satellite imagery analysis, autonomous space robotics, and space mission plans. Our members are actively contributing to Earth observation and space exploration.",
    accent: "#9c0534" },
  { title: "Engineering Solutions for Health",
    body: "TAIH researchers apply AI to biomedical diagnostics, personalized medicine, and advancing equitable integration of AI into healthcare.",
    accent: "#a61b1f" },
  { title: "Transdisciplinary Research",
    body: "Transdisciplinary Research is a central tenant of our work by design. Our researchers comprise of experts in engineering, medical applications, and social implications of AI to create inclusive and implementable research.",
    accent: "#ffa300" },
];

function Pillars() {
  return (
    <section className="taih-section">
      <div className="taih-eyebrow">Who are TAIH? &nbsp;·&nbsp; Our Objectives</div>
      <h2 className="taih-h2">Where AI meets every faculty</h2>
      <p className="taih-lead">
        The University of Calgary's Transdisciplinary Artificial Intelligence Hub (TAIH) is a collaborative research initiative dedicated to advancing interdisciplinary AI to address complex societal and technological challenges. Our goal is to bring together researchers, students, and industry partners to develop high-impact AI innovation. The TAIH fosters an inclusive and collaborative space where members from all faculties can contribute, connect, and facilitate AI research.
      </p>
      <div className="taih-pillars">
        {PILLARS.map(p => (
          <article key={p.title} className="taih-pillar">
            <div className="taih-pillar-bar" style={{background:p.accent}} />
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
window.Pillars = Pillars;
