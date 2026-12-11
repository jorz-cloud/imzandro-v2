import Zlogo from "../assets/Zlogo.png";



const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];



  

  return (
    <footer className="w-full bg-textdark text-white px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">

        {/* Main Footer */}
        <div className="flex flex-col md:flex-row justify-between gap-12 pb-14">

          {/* Logo and Description */}
          <div className="max-w-md">
            <a
            href="#home"
            className="flex items-center"
            >
            <img
                src={Zlogo}
                alt="Zandro Logo"
                className="w-12 h-12 object-contain bg-white rounded-full px-1 py-1"
            />
            </a>

            <p className="text-white/60 mt-5 leading-relaxed">
              Designing meaningful digital experiences through
              creativity, functionality, and thoughtful design.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-accent transition"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-accent transition"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.behance.net/"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-accent transition"
              >
                Behance ↗
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 pt-7 flex flex-col md:flex-row justify-between gap-4 text-sm text-white/50">
          <p>
            © {currentYear} Zandro Ortega. All rights reserved.
          </p>

          <p>
            Designed & Developed with creativity.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
