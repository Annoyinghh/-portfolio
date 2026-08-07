import { profile } from '../data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span className="footer-text">
          <span className="p">$</span> {profile.name} — built with React · {year}
        </span>
        <span className="footer-text">Ctrl+C to exit · <a href="#top">↑ back to top</a></span>
      </div>
    </footer>
  );
}
