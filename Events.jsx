/* global React */
const EVENTS = [
  { tag: "Online", title: "Reading Group", img: "reading-group.jpg",
    body: "Our reading groups bring together TAIH members to critically engage with emerging AI literature, foster transdisciplinary dialogue, and spark new collaborations." },
  { tag: "University of Calgary", title: "Symposiums & Talks", img: "symposiums-talks.jpg",
    body: "We host symposiums and invited talks to showcase leading AI research and applications across disciplines — bringing together researchers, industry partners, and students." },
  { tag: "Hybrid · UCalgary + Online", title: "Weekly Workshop", img: "weekly-workshop.jpg",
    body: "Weekly workshops provide hands-on opportunities to develop practical AI skills. Sessions focus on tools, emerging modelling techniques, and software to translate ideas into research." },
  { tag: "Hybrid · UCalgary + Online", title: "Hackathons", img: "hackathons.jpg",
    body: "Hackathons give emerging minds a chance to collaborate with peers and engineer creative AI-based solutions for real-world problems. Students across all disciplines are welcome to join." },
];

function Events() {
  return (
    <section className="taih-section taih-section-grey" id="events">
      <div className="taih-eyebrow">Events</div>
      <h2 className="taih-h2">Join us</h2>
      <p className="taih-lead">Join one of our events to understand more about our priorities and to meet fellow AI enthusiasts.</p>
      <div className="taih-grid taih-grid-2">
        {EVENTS.map(e => (
          <article key={e.title} className="taih-event-card taih-event-card-image">
            <div className="taih-event-media">
              <img src={"assets/events/" + e.img} alt="" />
            </div>
            <div className="taih-event-body">
              <div className="taih-event-tag">{e.tag}</div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <a className="taih-link">Learn more →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
window.Events = Events;
