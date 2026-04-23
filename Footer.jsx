/* global React */
function Footer() {
  return (
    <section className="taih-section" id="contact">
      <div className="taih-eyebrow">Contact Us To Collaborate</div>
      <h2 className="taih-h2">Let’s build something together</h2>
      <p className="taih-lead">
        We’d love to hear from you if you are interested in collaborating with us. Send us an email and we’ll get back to you as soon as we can.
      </p>
      <div className="taih-contact">
        <div className="taih-contact-info">
          <strong>Transdisciplinary AI Hub</strong>
          ICT Building, University of Calgary<br/>
          Calgary, Alberta, Canada T2N 1N4<br/>
          <span className="taih-muted">Email:</span> <a href="mailto:taih@ucalgary.ca">taih@ucalgary.ca</a>
        </div>
        <a className="taih-btn taih-btn-primary taih-btn-lg" href="mailto:taih@ucalgary.ca">Email Us!</a>
      </div>
      <button className="taih-back-to-top" onClick={() => window.scrollTo({top:0,behavior:"smooth"})}>↑ Back to Top</button>
      <div className="taih-copyright">©2025 Transdisciplinary AI Hub</div>
    </section>
  );
}
window.Footer = Footer;
