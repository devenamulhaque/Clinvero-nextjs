"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate small delay (or wait for real page ready)
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
     <div id="preloader" className="preloader-page bg-bg-body dark:bg-dark-body">
        <div className="loader">
            <p className="loader__text">loading</p>
            <span className="loader__circle"></span>
            <span className="loader__circle"></span>
        </div>
    </div>
  );
}
