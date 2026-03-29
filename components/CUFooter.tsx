import Link from 'next/link';

export default function CUFooter() {
  return (
    <footer className="cu-footer">
      <div className="container">
        <div className="cu-footer-grid">
          <div>
            <span className="cu-footer-logo">
              CHICKEN <span>UNION</span>
            </span>
            <p className="cu-footer-tagline">
              More than just chicken. It&apos;s a Union.<br />
              Palmerston North&apos;s home of proper fried chicken.
            </p>
            <div className="cu-footer-social">
              <a
                href="https://www.instagram.com/chickenunion_/"
                target="_blank"
                rel="noopener noreferrer"
                className="cu-footer-social-link"
                aria-label="Chicken Union on Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="cu-footer-col-title">Navigate</p>
            <ul className="cu-footer-links">
              <li><Link href="/" className="cu-footer-link">Home</Link></li>
              <li><Link href="/menu" className="cu-footer-link">Menu</Link></li>
              <li><Link href="/about" className="cu-footer-link">About</Link></li>
              <li>
                <a
                  href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cu-footer-link"
                >
                  Order Online
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="cu-footer-col-title">Hours</p>
            <div className="cu-footer-address">
              <p>Tuesday - Sunday</p>
              <p>11AM - 9PM</p>
              <br />
              <p>Monday: Closed</p>
            </div>
          </div>

          <div>
            <p className="cu-footer-col-title">Find Us</p>
            <div className="cu-footer-address">
              <p>54 The Square</p>
              <p>Palmerston North 4410</p>
              <p>New Zealand</p>
              <br />
              <a href="mailto:david@chickenunion.co.nz">
                david@chickenunion.co.nz
              </a>
              <br /><br />
              <a
                href="https://www.instagram.com/chickenunion_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @chickenunion_
              </a>
            </div>
          </div>
        </div>

        <div className="cu-footer-bottom">
          <p className="cu-footer-copy">
            &copy; {new Date().getFullYear()} Chicken Union. All rights reserved.
          </p>
          <p className="cu-footer-copy">
            Palmerston North, New Zealand
          </p>
        </div>
      </div>
      <style>{`.footer-credit { text-align: center; font-size: 0.68rem; opacity: 0.35; margin-top: 1.5rem; padding-bottom: 0.75rem; letter-spacing: 0.02em; } .footer-credit a { color: inherit; text-decoration: none; } .footer-credit a:hover { opacity: 0.7; }`}</style>
      <p className="footer-credit">Website by <a href="https://insightly.nz" target="_blank" rel="noopener noreferrer">Insightly</a></p>
    </footer>
  );
}
