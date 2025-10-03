import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return show ? (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 p-3 sm:p-4 rounded-full
                 bg-gradient-to-tr from-[#8245ec] to-pink-400 text-white
                 shadow-lg hover:scale-110 transition-transform duration-200 focus:outline-none"
      aria-label="Scroll to top"
    >
      <FaArrowUp size={22} />
    </button>
  ) : null;
};

export default ScrollToTop;
