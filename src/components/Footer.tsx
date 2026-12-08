const links = [
  { label: "Email", href: "mailto:16mukeshr@gmail.com" },
  { label: "GitHub", href: "https://github.com/Mukiewukie" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mukesh-ramanathan-6b0480280/" },
  { label: "Instagram", href: "https://instagram.com/mukiewukie16" },
];

export function Footer() {
  return (
    <footer id="contact" className="foot">
      <div className="wrap foot-in">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Let&apos;s build something useful.</h2>
          <p>
            I like building projects in robotics, electrical engineering, and
            software. If you&apos;re working on something I could help with or
            learn from, I&apos;d love to hear from you.
          </p>
        </div>
        <nav aria-label="Contact links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
