import { profile } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer-copy">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {profile.name} ({profile.handle}). All rights reserved.
        </p>
        <p style={{ marginTop: '4px', opacity: 0.6 }}>
          Designed with System Lab Aesthetic · Hosted on Cloudflare Pages
        </p>
      </div>
    </footer>
  );
}
