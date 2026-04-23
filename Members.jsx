/* global React */
const { useState } = React;

const lastName = (full) => {
  const parts = full.trim().split(/\s+/);
  return parts[parts.length - 1].toLowerCase();
};
const byLastName = (a, b) => lastName(a.name).localeCompare(lastName(b.name));

const DIRECTORS = [
  { name: "Samira Ebrahimi Kahou", role: "Founder & Director", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "samira-ebrahimi-kahou.jpg", lead: true },
  { name: "Ahmad Abdel Latif", role: "Founder & Co-Director", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "ahmad-abdel-latif.jpg" },
  { name: "Steve Drew", role: "Founder & Co-Director", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "steve-drew.jpg" },
  { name: "Mostafa Farrokhabadi", role: "Founder & Co-Director", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "mostafa-farrokhabadi.jpg" },
];

const ADVISORY = [
  { name: "Barry Cyril Sanders", role: "Professor", aff: "Department of Physics and Astronomy, University of Calgary, Canada", photo: "barry-sanders.png" },
  { name: "Cathy Eastwood", role: "Associate Director of Research and Strategic Partnerships", aff: "Department of Community Health Sciences, University of Calgary, Canada", photo: "cathy-eastwood.jpg" },
  { name: "Henry Leung", role: "Professor", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "henry-leung.png" },
  { name: "Laleh Behjat", role: "Professor", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada", photo: "laleh-behjat.jpg" },
].sort(byLastName);

const FACULTY = [
  { name: "Mahdis Bisheban", photo: "mahdis-bisheban.jpg", role: "Assistant Professor", aff: "Department of Mechanical and Manufacturing Engineering, University of Calgary, Canada" },
  { name: "Omar Boursalie", photo: "omar.jpg", role: "Assistant Professor", aff: "Department of Biomedical Engineering, University of Calgary, Canada" },
  { name: "Christine Cao", photo: "lunsheng-cao.jpg", role: "Assistant Professor", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada" },
  { name: "Jackson Cone", photo: "jackson-cone.jpg", role: "Assistant Professor", aff: "Department of Psychology, University of Calgary, Canada" },
  { name: "Lorenzo De Carli", photo: "de-carli.jpg", role: "Associate Professor", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada" },
  { name: "Nils Daniel Forkert", photo: "nils-forker.jpg", role: "Professor", aff: "Departments of Radiology, University of Calgary, Canada" },
  { name: "Gouri Ginde", photo: "gouri-ginde.png", role: "Assistant Professor", aff: "Department of Electrical and Software Engineering, University of Calgary, Canada" },
  { name: "Ana Nikolic", photo: "ana-nikolic.jpg", role: "Assistant Professor", aff: "Department of Pathology and Laboratory Medicine, University of Calgary, Canada" },
  { name: "Viki Kumar Prasad", photo: "viki-kumar-prasad.jpg", role: "Assistant Professor", aff: "Department of Chemistry, University of Calgary, Canada" },
  { name: "Joseph Thekinen", photo: "joseph-thekinen.png", role: "Assistant Professor", aff: "Department of Mechanical and Manufacturing Engineering, University of Calgary, Canada" },
  { name: "Xin Wang", photo: "xin-wang.jpg", role: "Professor", aff: "Department of Geomatic Engineering, University of Calgary, Canada" },
  { name: "Hongzhou Yang", photo: "hongzhou-yang.jpg", role: "Assistant Professor", aff: "Department of Geomatics Engineering, University of Calgary, Canada" },
];

const ASSOCIATES = [
  // coming soon
];

const STUDENTS = [
  // coming soon
];

const ADMINS = [
  { name: "Jialin Yang", photo: "jialin-yang.jpg", role: "PhD Student", aff: "University of Calgary, Canada" },
  { name: "John Pangas", photo: "john-pangas.jpg", role: "MSc Student", aff: "University of Calgary, Canada" },
  { name: "Niki Mehri", photo: "niki-mehri.jpg", role: "MSc Student", aff: "University of Calgary, Canada" },
  { name: "Nils Kiele", photo: "nils-kiele.jpg", role: "PhD Student", aff: "University of Calgary, Canada" },
].sort(byLastName);

function Initials({ name }) {
  const i = name.split(" ").map(s => s[0]).slice(0, 2).join("");
  return <div className="taih-portrait taih-portrait-fallback">{i}</div>;
}

function MemberCard({ p }) {
  return (
    <div className="taih-member">
      {p.photo
        ? <img className="taih-portrait" src={"assets/people/" + p.photo} alt="" />
        : <Initials name={p.name} />}
      <div className="taih-member-name">{p.name}</div>
      <div className="taih-member-role">{p.role}</div>
      <div className="taih-member-aff">{p.aff}</div>
    </div>
  );
}

function MemberSection({ title, members, layout = "grid-3", topMargin = "0" }) {
  if (!members || members.length === 0) {
    return (
      <>
        <h2 className="taih-subhead" style={{marginTop:topMargin}}>{title}</h2>
        <div className="taih-subhead-rule" />
        <p style={{textAlign:"center", color:"var(--fg-3)", fontStyle:"italic", margin:"24px 0"}}>Coming soon</p>
      </>
    );
  }
  return (
    <>
      <h2 className="taih-subhead" style={{marginTop:topMargin}}>{title}</h2>
      <div className="taih-subhead-rule" />
      <div className={"taih-grid taih-" + layout}>
        {members.map(p => <MemberCard key={p.name} p={p} />)}
      </div>
    </>
  );
}

function MembersPage() {
  return (
    <section className="taih-section" id="members">
      <div className="taih-eyebrow">Our Group &nbsp;·&nbsp; Meet The Team</div>
      <h2 className="taih-h2">Members</h2>
      <p className="taih-lead">Our group includes faculty members at the University of Calgary with research focuses on AI theory and applications. We welcome faculty members across all disciplines and departments to join in the initiative.</p>

      <h2 className="taih-subhead" style={{marginTop:"32px"}}>Founding Members and Leadership</h2>
      <div className="taih-subhead-rule" />
      <div className="taih-grid taih-grid-1" style={{maxWidth:"320px", margin:"24px auto 0"}}>
        {DIRECTORS.filter(p => p.lead).map(p => <MemberCard key={p.name} p={p} />)}
      </div>
      <div className="taih-grid taih-grid-3" style={{marginTop:"32px"}}>
        {DIRECTORS.filter(p => !p.lead).map(p => <MemberCard key={p.name} p={p} />)}
      </div>

      <MemberSection title="Advisory Board" members={ADVISORY} layout="grid-2" topMargin="5rem" />
      <MemberSection title="Full Members" members={FACULTY} layout="grid-3" topMargin="5rem" />
      <MemberSection title="Associate Members" members={ASSOCIATES} layout="grid-3" topMargin="5rem" />
      <MemberSection title="Students" members={STUDENTS} layout="grid-3" topMargin="5rem" />
      <MemberSection title="Admins" members={ADMINS} layout="grid-2" topMargin="5rem" />
    </section>
  );
}
window.MembersPage = MembersPage;
