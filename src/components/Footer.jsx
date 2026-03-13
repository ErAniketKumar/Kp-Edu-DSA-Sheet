export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">KP</span>
          <span>KalawatiPutra Edu</span>
        </div>
        <p className="footer-tagline">
          Top 100 curated interview problems · Organized by pattern
        </p>
        <div className="footer-divider" />
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} KalawatiPutra Edu. Built for learners, by learners.
        </p>
      </div>
    </footer>
  );
}
