/* global React */
function UCalgaryFooter() {
  return (
    <footer className="uc-footer">
      <div className="uc-footer-disclaimer">
        Powered by UCalgary. The views, information, or opinions expressed on this site are solely those of the individual(s) involved and do not necessarily represent the position of the University of Calgary as an institution.
      </div>
      <div className="uc-footer-links">
        <span className="uc-footer-mark">University of Calgary</span>
        <a>Website Terms &amp; Conditions</a>
        <a>Privacy Policy</a>
        <span className="uc-footer-copy">Copyright © 2026</span>
      </div>
    </footer>
  );
}
window.UCalgaryFooter = UCalgaryFooter;
