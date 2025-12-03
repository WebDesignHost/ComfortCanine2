import { memo, useEffect, useState } from "react";

function Header() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const trustMessages = [
    "47,000+ DOGS MOVING BETTER",
    "FREE SHIPPING ON 2+ JARS",
    "60-DAY MONEY-BACK GUARANTEE",
    "VET-APPROVED INGREDIENTS",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % trustMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [trustMessages.length]);

  return (
    <>
      {/* Announcement Bar */}
      <aside className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground py-3 px-4 text-center text-sm font-semibold overflow-hidden relative" role="banner" aria-label="Promotional banner">
        <div className="relative h-5">
          {trustMessages.map((message, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                index === currentMessageIndex
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {message}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border shadow-sm backdrop-blur-sm bg-background/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            {/* Logo */}
            <h1 className="text-2xl font-bold text-primary tracking-tight">
              ComfortCanine
            </h1>
          </div>
        </div>
      </header>
    </>
  );
}

export default memo(Header);
