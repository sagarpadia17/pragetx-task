"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const images = [
  "/img6.svg",
  "/img5.svg",
  "/img4.svg",
  "/img3.svg",
  "/img2.svg",
  "/img1.svg",
];
const stages = [
  { label: "Design", labelPosition: "left-2", position: "left-0 -translate-x-1/2", bg: "from-gray-900 via-gray-500 to-gray-200" },
  { label: "Develop", labelPosition: "left-1/2 -translate-x-1/2", position: "left-1/2 -translate-x-1/2", bg: "from-gray-400 via-gray-900 to-gray-400" },
  { label: "Test", labelPosition: "right-2", position: "left-[95%] translate-x-1/2", bg: "from-gray-200 via-gray-500 to-gray-900" },
  { label: "", labelPosition: "left-2", position: "left-0 -translate-x-1/2", bg: "from-white via-white to-white", },
];

export default function HoverSlider() {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 500);

    return () => clearInterval(interval);
  }, []);
  const baseSizes = [50, 22, 10, 7.5, 5, 2.5];

  const getWidth = (index: number) => {
    const total = images.length;

    let position;

    if (hoveredIndex === total - 1) {
      // If last image is hovered → reverse order
      position = (hoveredIndex - index + total) % total;
    } else {
      // Normal behavior
      position = (index - hoveredIndex + total) % total;
    }

    return baseSizes[position];
  };
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDarkMode(false);
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };
  return (
    <div className="p-8 w-full flex flex-col items-center justify-center bg-white dark:bg-gray-900">
      <div className="container h-full flex flex-col gap-6 items-center justify-center">
        <div
          onClick={toggleDarkMode}
          className={`relative w-40 h-14 flex items-center cursor-pointer rounded-2xl p-1 transition-all duration-500 ease-in-out border
    ${darkMode ? "bg-gray-900 border-white" : "bg-white  border-gray-900"}
  `}
        >
          <div
            className={`absolute w-16 h-12 flex items-center justify-center
      transition-all duration-500 ease-in-out
      ${darkMode ? "translate-x-22" : "translate-x-0"}
    `}
          >
            <img
              src={darkMode ? "/dark.svg" : "/light.svg"}
              alt="theme"
              className=" transition-all duration-500 ease-in-out rotate-0"
            />
          </div>
        </div>
        <div
          className={`relative w-96 h-24 rounded-2xl overflow-hidden transition-all duration-500 ease-linear border border-black bg-linear-to-r ${stages[step].bg}`}
        >
          {/* Text */}
          {stages[step].label && (
            <div
              className={`absolute top-1/2 -translate-y-1/2 text-white text-lg font-normal ${stages[step].labelPosition} `}
            >
              {stages[step].label}
            </div>
          )}

          {/* Car */}
          <div
            className={`absolute bottom-0 transition-all duration-500 ease-linear ${stages[step].position}`}
          >
            <img src="/car.svg" alt="Car" className="w-12" />
          </div>
        </div>
        <div className="w-full h-125 flex overflow-hidden gap-2">
          {images.map((src, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(0)}
              className="h-full transition-all duration-500 ease-in-out"
              style={{
                width: `${getWidth(index)}%`,
              }}
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}