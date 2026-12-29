import { useState } from "react";
import "./Footer.css";
import logo from "../assets/f8afb3b0888c8307d1e1088ac1d1a4bfc93b74dc.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Women’s Collection", href: "/women" },
  { label: "Men’s Collection", href: "/men" },
  { label: "Kids' Collection", href: "/kids" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Sign In / Register", href: "/login" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Refund Policy", href: "/refund" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <path d="M14 8.5h3V5h-3c-2.5 0-4 1.6-4 4v2H7v3.5h3V22h3.6v-7.5h3l.5-3.5h-3.5V9.3c0-.5.3-.8.9-.8z" />
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: (
      <path d="M22 5.9c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.8a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.5 11.6 11.6 0 0 0 8.3 20c7.500 0 11.700-6.300 11.700-11.700v-.5c.8-.6 1.5-1.3 2-1.9z" />
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.900l1.200-5s-.3-.6-.3-1.500c0-1.400.8-2.400 1.800-2.400.9 0 1.300.6 1.300 1.400 0 .9-.5 2.100-.8 3.300-.2 1 .5 1.800 1.500 1.800 1.800 0 3.100-1.900 3.100-4.600 0-2.400-1.700-4.100-4.200-4.100-2.900 0-4.500 2.100-4.500 4.400 0 .9.300 1.800.8 2.300.1.100.1.200.1.300l-.3 1.200c0 .2-.2.200-.4.1-1.300-.6-2-2.400-2-3.900 0-3.200 2.300-6.100 6.600-6.100 3.500 0 6.200 2.500 6.200 5.800 0 3.400-2.200 6.200-5.200 6.200-1 0-2-.5-2.300-1.100l-.6 2.400c-.2.9-.8 1.900-1.200 2.600A10 10 0 1 0 12 2z" />
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </g>
    ),
  },
];

function LinkColumn({ title, links }) {
  return (
    <nav className="footer-col" aria-label={title}>
      <h3 className="footer-title">{title}</h3>
      <ul className="footer-links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // TODO: send the email to your backend
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="footer">
      {/* Newsletter section */}
      <div className="newsletter">
        <div className="newsletter-text">
          <svg
            className="mail-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M2 9l10-7 10 7v13H2V9z" />
            <path d="M2 9l10 7 10-7M2 22l7.5-7.5M22 22l-7.5-7.5" />
          </svg>
          <div>
            <h2>Stay Stylish With Fashion Updates</h2>
            <p>
              Subscribe for new arrivals, seasonal styling tips &amp; exclusive
              fashion deals!
            </p>
          </div>
        </div>

        <form className="subscribe-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Your email address"
            aria-label="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Subscribe</button>
        </form>

        <div className="socials">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              aria-label={s.name}
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {s.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="footer-grid">
          <div className="footer-col">
            <img src={logo} alt="Vibrant Fashions" className="footer-logo" />
            <p className="about">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
          </div>

          <LinkColumn title="Quick Links" links={quickLinks} />
          <LinkColumn title="Customer Service" links={serviceLinks} />

          <div className="footer-col">
            <h3 className="footer-title">Contact US</h3>
            <address className="contact">
              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2zm0 10.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                </svg>
                <div>
                  <strong>Address:</strong>
                  <p>
                    928, Iconic Shyamal, Shyamal Cross Road, Shyamal Ahmedabad -
                    380015
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                </svg>
                <div>
                  <strong>Mobile:</strong>
                  <p>
                    <a href="tel:+9197247813373">+91 97247 813373</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M2 5h20v1.5l-10 6.5L2 6.5V5zm0 4l10 6.5L22 9v10H2V9z" />
                </svg>
                <div>
                  <strong>Email:</strong>
                  <p>
                    <a href="mailto:info@mayurwebtech.com">
                      info@mayurwebtech.com
                    </a>
                  </p>
                </div>
              </div>
            </address>
          </div>
        </div>

        <div className="copyright">
          Copyright © 2025 Mayur Web Technology Pvt.Ltd
        </div>
      </div>
    </footer>
  );
}

export default Footer;
