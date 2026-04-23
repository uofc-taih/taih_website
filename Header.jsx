/* global React */
const { useState } = React;

function Header({ active, onNavigate }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "members", label: "Members" },
    { id: "events", label: "Events" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <header className="taih-header">
      <a className="taih-brand" onClick={() => onNavigate("home")}>
        <img src="assets/logos/taih-logo-mixed.png" alt="TAIH" />
        <span className="taih-brand-text">
          <span className="t1">Transdisciplinary AI Hub</span>
          <span className="t2">Bringing AI Researchers Together</span>
        </span>
      </a>
      <nav className="taih-nav">
        {links.map(l => (
          <a key={l.id}
             className={"taih-nav-link" + (active === l.id ? " is-active" : "")}
             onClick={() => onNavigate(l.id)}>
            {l.label}
          </a>
        ))}
        <div className="taih-search">
          <input placeholder="Search" />
        </div>
      </nav>
    </header>
  );
}

window.Header = Header;
