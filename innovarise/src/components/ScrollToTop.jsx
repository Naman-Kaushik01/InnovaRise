
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {

  const { pathname, hash } = useLocation();

  useEffect(() => {

    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });

      return;
    }

    const frame = requestAnimationFrame(() => {

      const element = document.getElementById(
        hash.substring(1)
      );

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        window.scrollTo(0, 0);
      }

    });

    return () => cancelAnimationFrame(frame);

  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
