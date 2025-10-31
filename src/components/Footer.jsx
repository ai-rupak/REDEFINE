import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";

const Footer = () => {
  const exploreLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const productLinks = [
    { name: "zTerminal ↗", href: "#", external: true },
    { name: "zData", href: "#" },
    { name: "zAI", href: "#" },
    { name: "Radiant ↗", href: "#", external: true },
    { name: "Zigma ↗", href: "#", external: true, dimmed: true },
  ];

  const socialLinks = [
    { name: "Discord", icon: <FaDiscord />, href: "#" },
    { name: "X", icon: <FaTwitter />, href: "#" },
    { name: "Youtube", icon: <FaYoutube />, href: "#" },
    { name: "Medium", icon: <FaMedium />, href: "#" },
  ];

  const resourceLinks = [
    { name: "Media Kit", href: "#" },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-violet-500 to-violet-400 text-black py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Logo */}
          <div className="md:col-span-1">
            <h2 className="text-3xl font-black tracking-wider">REDEFINE</h2>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold mb-4 tracking-wider opacity-70">EXPLORE</h3>
            <ul className="space-y-3">
              {exploreLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-medium hover:bg-black hover:text-violet-400 hover:px-4 hover:py-1 hover:rounded-md inline-block transition-all hover:scale-105"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-bold mb-4 tracking-wider opacity-70">PRODUCTS</h3>
            <ul className="space-y-3">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`text-lg font-medium hover:bg-black hover:text-violet-400 hover:px-4  hover:rounded-md inline-block transition-all hover:scale-105 ${
                      link.dimmed ? "opacity-50" : ""
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-xs font-bold mb-4 tracking-wider opacity-70">FOLLOW US</h3>
            <ul className="space-y-3">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-medium hover:bg-black hover:text-violet-400 hover:px-4  hover:rounded-md inline-block transition-all hover:scale-105"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-bold mb-4 tracking-wider opacity-70">RESOURCES</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-medium hover:bg-black hover:text-violet-400 hover:px-4  hover:rounded-md inline-block transition-all hover:scale-105"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-black/10 text-xs">
          <p className="font-medium mb-4 md:mb-0">©REDEFINE 2025. ALL RIGHTS RESERVED</p>
          <a 
            href="#privacy" 
            className="font-medium hover:opacity-70 transition-opacity"
          >
            PRIVACY POLICY
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;