import { useEffect, useLayoutEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Terminal from "./components/Terminal";
import SelectedWork from "./components/SelectedWork";
import Service from "./components/Service";
import Contact from "./components/Contact";
import AdminPage from "./admin/AdminPage";

function App() {
  // Start the website at the top when it loads.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Remove any #section from the URL so the browser doesn't jump to it.
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    window.scrollTo(0, 0);

    // Scroll to the top again after images/fonts finish loading,
    // in case the browser tries to restore the position late.
    const handleLoad = () => window.scrollTo(0, 0);
    window.addEventListener("load", handleLoad);


    return () => window.removeEventListener("load", handleLoad);
  }, []);
  // Global scroll-reveal animation.
  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");

    // Show everything immediately if IntersectionObserver is unsupported.
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // Animate each element only once.
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    // Observe all elements with data-reveal.
    revealElements.forEach((element) => {
      observer.observe(element);
    });

    // Clean up when the component unmounts.
    return () => {
      observer.disconnect();
    };
  }, []);

  if (window.location.pathname === "/admin") {
      return <AdminPage />;
    }

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Terminal />
        <SelectedWork />
        <Service />
        <Contact />
      </main>
    </>
  );
}

export default App;