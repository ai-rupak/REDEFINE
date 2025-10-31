import { useEffect, useRef } from "react";
import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const columnsRef = useRef([]);
  const logoRef = useRef(null);
  const bottomBarRef = useRef(null);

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
  
  ];

  const socialLinks = [
    { name: "Discord", icon: <FaDiscord />, href: "#" },
    { name: "X", icon: <FaTwitter />, href: "#" },
    { name: "Youtube", icon: <FaYoutube />, href: "#" },
    { name: "Medium", icon: <FaMedium />, href: "#" },
  ];

  const resourceLinks = [{ name: "Media Kit", href: "#" }];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate logo with magnetic effect
      gsap.from(logoRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        scale: 0.5,
        opacity: 0,
        rotation: -10,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
      });

      // Stagger animate columns
      gsap.from(columnsRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      // Animate bottom bar
      gsap.from(bottomBarRef.current, {
        scrollTrigger: {
          trigger: bottomBarRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      // Interactive link animations
      const links = footerRef.current.querySelectorAll("a");
      links.forEach((link) => {
        link.addEventListener("mouseenter", () => {
          gsap.to(link, {
            scale: 1.05,
            x: 5,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        link.addEventListener("mouseleave", () => {
          gsap.to(link, {
            scale: 1,
            x: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !columnsRef.current.includes(el)) {
      columnsRef.current.push(el);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-gradient-to-br from-violet-300 via-violet-400 to-purple-600 text-black py-16 px-6 md:px-12 overflow-hidden"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-20 mb-16">
          {/* Logo */}
          <div ref={logoRef} className="md:col-span-1">
            <h2 className="text-4xl md:text-5xl font-black tracking-wider hover:scale-110 transition-transform duration-300 cursor-pointer gap-3 flex items-center">
              REDEFINE
            </h2>
          </div>

          {/* Explore */}
          <div ref={addToRefs}>
            <h3 className="text-xs font-bold mb-6 tracking-widest opacity-70">
              EXPLORE
            </h3>
            <ul className="space-y-4">
              {exploreLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-semibold hover:bg-black hover:text-violet-400 hover:px-4 hover:py-2 hover:rounded-lg inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div ref={addToRefs}>
            <h3 className="text-xs font-bold mb-6 tracking-widest opacity-70">
              PRODUCTS
            </h3>
            <ul className="space-y-4">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`text-lg font-semibold hover:bg-black hover:text-violet-400 hover:px-4 hover:py-1 hover:rounded-lg inline-block transition-all duration-300 ${
                      link.dimmed ? "opacity-40 hover:opacity-60" : ""
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div ref={addToRefs}>
            <h3 className="text-xs font-bold mb-6 tracking-widest opacity-70">
              FOLLOW US
            </h3>
            <ul className="space-y-4">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-semibold hover:bg-black hover:text-violet-400 hover:px-4 hover:py-2 hover:rounded-lg inline-flex items-center gap-3 transition-all duration-300 group"
                  >
                    <span className="group-hover:rotate-12 transition-transform duration-300">
                      {link.icon}
                    </span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div ref={addToRefs}>
            <h3 className="text-xs font-bold mb-6 tracking-widest opacity-70">
              RESOURCES
            </h3>
            <ul className="space-y-4">
              {resourceLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-lg font-semibold hover:bg-black hover:text-violet-400 hover:px-4 hover:py-2 hover:rounded-lg inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          ref={bottomBarRef}
          className="flex flex-col md:flex-row justify-between items-center pt-10 border-t-2 border-black/20 text-xs font-bold tracking-wider"
        >
          <p className="mb-4 md:mb-0 hover:scale-105 transition-transform cursor-pointer">
            ©REDEFINE 2025. ALL RIGHTS RESERVED
          </p>
          <a
            href="#privacy"
            className="hover:bg-black hover:text-violet-400 hover:px-4 hover:py-2 hover:rounded-lg transition-all duration-300"
          >
            PRIVACY POLICY
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;