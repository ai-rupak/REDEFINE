import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { HiVolumeUp, HiVolumeOff } from "react-icons/hi";

const Button = ({ id, title, rightIcon, containerClass }) => (
  <button id={id} className={clsx("px-4 py-2 rounded-full", containerClass)}>
    <span className="flex items-center gap-2">
      {title}
      {rightIcon}
    </span>
  </button>
);

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const NavBar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [showAudioPopup, setShowAudioPopup] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Check if user has previously made a choice
  useEffect(() => {
    const audioPreference = localStorage.getItem('audioPreference');
    if (audioPreference !== null) {
      setShowAudioPopup(false);
      setHasInteracted(true);
      if (audioPreference === 'true') {
        setIsAudioPlaying(true);
        setIsIndicatorActive(true);
      }
    }
  }, []);

  const handleAudioChoice = (playAudio) => {
    setShowAudioPopup(false);
    setHasInteracted(true);
    localStorage.setItem('audioPreference', playAudio.toString());
    
    if (playAudio) {
      setIsAudioPlaying(true);
      setIsIndicatorActive(true);
    }
  };

  const toggleAudioIndicator = () => {
    const newState = !isAudioPlaying;
    setIsAudioPlaying(newState);
    setIsIndicatorActive(newState);
    localStorage.setItem('audioPreference', newState.toString());
  };

  useEffect(() => {
    if (isAudioPlaying && hasInteracted) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying, hasInteracted]);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <>
      {/* Audio Permission Popup */}
      {showAudioPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-blue-500/30 rounded-2xl p-8 max-w-md mx-4 shadow-2xl transform transition-all animate-fadeIn">
            <div className="flex flex-col items-center text-center space-y-6">
              {/* Icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                <div className="relative bg-blue-500/10 p-4 rounded-full">
                  <HiVolumeUp className="w-12 h-12 text-blue-400" />
                </div>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Enhance Your Experience</h2>
                <p className="text-gray-400 text-sm">
                  Would you like to enable background music for an immersive experience?
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 w-full">
                <button
                  onClick={() => handleAudioChoice(false)}
                  className="flex-1 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-medium transition-all duration-200 hover:scale-105"
                >
                  No Thanks
                </button>
                <button
                  onClick={() => handleAudioChoice(true)}
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
                >
                  Play Music
                </button>
              </div>

              <p className="text-xs text-gray-500">
                You can change this anytime using the audio button
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <div
        ref={navContainerRef}
        className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
      >
        <header className="absolute top-1/2 w-full -translate-y-1/2">
          <nav className="flex size-full items-center justify-between p-4">
            <div className="flex items-center gap-7">
              <img src="/img/logo.png" alt="logo" className="w-10" />
              {/* <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">

             </div> */}

              <Button
                id="product-button"
                title="Products"
                rightIcon={<TiLocationArrow />}
                containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
              />
            </div>

            <div className="flex h-full items-center">
              <div className="hidden md:block">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={`#${item.toLowerCase()}`}
                    className="nav-hover-btn px-4 py-2 text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>

              {/* Enhanced Audio Button */}
              <button
                onClick={toggleAudioIndicator}
                className="ml-10 relative group"
                title={isAudioPlaying ? "Mute audio" : "Play audio"}
              >
                <audio
                  ref={audioElementRef}
                  className="hidden"
                  src="/audio/loop.mp3"
                  loop
                />
                
                {/* Button Background */}
                <div className={clsx(
                  "relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300",
                  isAudioPlaying 
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-400/30" 
                    : "bg-gray-800/50 border border-gray-700/50 hover:border-gray-600"
                )}>
                  {/* Icon */}
                  <div className="relative">
                    {isAudioPlaying ? (
                      <HiVolumeUp className="w-5 h-5 text-blue-400" />
                    ) : (
                      <HiVolumeOff className="w-5 h-5 text-gray-400 group-hover:text-gray-300" />
                    )}
                  </div>

                  {/* Audio Visualizer Bars */}
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <div
                        key={bar}
                        className={clsx(
                          "w-0.5 rounded-full transition-all duration-300",
                          isIndicatorActive 
                            ? "bg-blue-400 animate-audioWave" 
                            : "bg-gray-600 h-2"
                        )}
                        style={{
                          animationDelay: `${bar * 0.1}s`,
                          height: isIndicatorActive ? '16px' : '8px'
                        }}
                      />
                    ))}
                  </div>

                  {/* Status Text */}
                  {/* <span className={clsx(
                    "text-xs font-medium hidden sm:block transition-colors",
                    isAudioPlaying ? "text-blue-300" : "text-gray-400"
                  )}>
                    {isAudioPlaying ? "Playing" : "Muted"}
                  </span> */}
                </div>

                {/* Glow Effect */}
                {isAudioPlaying && (
                  <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-xl -z-10 animate-pulse"></div>
                )}
              </button>
            </div>
          </nav>
        </header>
      </div>

      <style jsx>{`
        @keyframes audioWave {
          0%, 100% { height: 8px; }
          50% { height: 20px; }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-audioWave {
          animation: audioWave 0.8s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default NavBar;