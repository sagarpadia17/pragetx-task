"use client";
import { useEffect, useState } from "react";

const OrchestrationDiagram = () => {
  const allTrayItems = [
    "ERP",
    "CRM",
    "Subscriptions",
    "Legacy billing",
    "Booking system",
  ];
  const traySets = [
    {
      images: ["/aws.svg", "/chatgpt.svg", "/slack.svg", "/crewai.svg"],
      items: ["ERP", "CRM", "Subscriptions", "Legacy billing", "Booking system"],
      dataPipelineImage: "/zapier.svg",
      numberOfPSPs: 4,
    },
    {
      images: ["/aws.svg", "/chatgpt.svg", "/slack.svg", "/crewai.svg", "/zapier.svg", "fastapi.svg"],
      items: ["CRM", "Booking system"],
      dataPipelineImage: "/zapier.svg",
      numberOfPSPs: 0,
    },
    {
      images: ["/aws.svg", "/chatgpt.svg", "/slack.svg", "/crewai.svg"],
      items: ["CRM", "Subscriptions", "Booking system"],
      dataPipelineImage: "/zapier.svg",
      numberOfPSPs: 2,
    },
    {
      images: ["/aws.svg", "/chatgpt.svg", "/slack.svg", "/crewai.svg", "/fastapi.svg"],
      items: ["ERP", "Subscriptions", "Legacy billing", "Booking system"],
      dataPipelineImage: "/zapier.svg",
      numberOfPSPs: 3,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  const [imageIndex, setImageIndex] = useState(0);
  const [isImagesFlipped, setIsImagesFlipped] = useState(false);
  const [isDataPipelineFlipped, setIsDataPipelineFlipped] = useState(false);
  const [isPSPFlipped, setIsPSPFlipped] = useState(false);
  const [pspIndex, setPspIndex] = useState(0);
  useEffect(() => {
    if (imageIndex < traySets[activeIndex].images.length) {
      const timer = setTimeout(() => {
        setImageIndex((prev) => prev + 1);
      }, 400);

      return () => clearTimeout(timer);
    } else {
      setIsImagesFlipped(true);
    }
  }, [imageIndex, activeIndex]);
  useEffect(() => {
    if (!isImagesFlipped) return;

    const timer = setTimeout(() => {
      setIsDataPipelineFlipped(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [isImagesFlipped]);
  useEffect(() => {
    if (!isDataPipelineFlipped) return;

    const totalPSPs = traySets[activeIndex].numberOfPSPs;

    if (pspIndex < totalPSPs) {
      const timer = setTimeout(() => {
        setPspIndex((prev) => prev + 1);
      }, 400);

      return () => clearTimeout(timer);
    } else {
      setIsPSPFlipped(true);
    }
  }, [pspIndex, isDataPipelineFlipped, activeIndex]);
  useEffect(() => {
    if (
      isImagesFlipped &&
      isDataPipelineFlipped &&
      isPSPFlipped
    ) {
      const timer = setTimeout(() => {
        setPrevIndex(activeIndex);
        setActiveIndex((prev) => (prev + 1) % traySets.length);

        // 🔁 Reset everything for next cycle
        setImageIndex(0);
        setIsImagesFlipped(false);
        setIsDataPipelineFlipped(false);
        setIsPSPFlipped(false);
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [
    isImagesFlipped,
    isDataPipelineFlipped,
    isPSPFlipped,
    activeIndex,
  ]);
  return (
    <div className="bg-[#0d1738] flex items-center justify-center">
      <div className="container  px-4 py-16 gap-16 flex flex-col">

        {/* TEXT */}
        <div className="w-1/2">
          <h3 className="text-[1.625rem] font-bold text-white inline">
            Choose an integration path.
          </h3>
          <p className="text-[1.625rem] font-bold text-[#839bc8] inline">
            With AI-powered support, rich documentation, and built-in debugging tools.
          </p>
        </div>

        {/* DIAGRAM AREA */}
        <div className="w-full relative h-125 flex items-center justify-center">
          <div className='absolute inset-0 bg-[radial-gradient(700px_420px_at_50%_45%,rgba(99,91,255,0.12),transparent_65%),radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[auto,14px_14px]'> </div>

          <div className="absolute top-0 flex items-center gap-3 p-2 bg-[#122054] rounded-lg">
            {allTrayItems.map((item, index) => {
              const prevSet = traySets[prevIndex].items;
              const currentSet = traySets[activeIndex].items;

              const wasActive = prevSet.includes(item);
              const isActive = currentSet.includes(item);

              let animationClass = "";

              if (!wasActive && isActive) {
                animationClass = "animate-in";
              } else if (wasActive && !isActive) {
                animationClass = "animate-out";
              }

              return (
                <div key={index} className={` rounded transition-all duration-300
        ${isActive
                    ? "bg-[#2c2484] border border-[#2c2484]"
                    : "bg-transparent border border-dashed border-[#362bba]"
                  }
        `}>
                  <div
                    className={`
        h-9 px-4 rounded text-sm font-medium flex items-center justify-center
        transition-all duration-300
        ${animationClass}
      `}
                  >
                    <span
                      className={`transition-opacity duration-300 ${isActive ? "text-[#f2f7fe] opacity-100" : "opacity-0"
                        }`}
                    >
                      {item}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="absolute top-14 left-[38.5%] h-16 border-l border-dashed border-[#362bba]" />
          <div className="absolute top-14 right-[38.5%] h-16 border-l border-dashed border-[#362bba]" />
          <div className="absolute top-38 left-[38.5%] h-24 border-l border-dashed border-[#362bba]" />
          <div className="absolute top-38 right-[38.5%] h-24 border-l border-dashed border-[#362bba]" />
          <div className="absolute top-[53%] left-[30%] w-16 border-t border-dashed border-[#362bba]" />
          <div className="absolute top-[53%] left-[42%] w-24 border-t border-dashed border-[#362bba]" />
          <div className="absolute top-[53%] right-[40%] w-32 border-t border-dashed border-[#362bba]" />
          <div className="absolute top-[53%] right-[20%] w-60 border-t border-dashed border-[#362bba]" />
          <div className="absolute top-1/2  h-24 border-l border-dashed border-[#362bba]" />
          <div className="absolute flex items-center justify-center top-1/4 transform -translate-y-1/4 gap-48">
            <div className="bg-[#533afd] h-9 px-4 rounded flex items-center justify-center ">
              <p className="text-[#f2f7fe] text-sm">SDK</p>
            </div>
            <div className="bg-[#533afd] h-9 px-4 rounded flex items-center justify-center">
              <p className="text-[#f2f7fe] text-sm">Event Designations</p>
            </div>
          </div>
          <div className="absolute left-[20%] grid grid-cols-3 grid-rows-2 gap-2 p-2 bg-[#122054] rounded-lg mt-8">
            {Array.from({ length: 6 }).map((_, index) => {
              const images = traySets[activeIndex].images;
              const totalSlots = 6;
              const reverseSlotIndex = totalSlots - 1 - index;
              const shouldRenderImage = reverseSlotIndex < images.length && reverseSlotIndex < imageIndex;
              const imagePosition = images.length - 1 - reverseSlotIndex;
              return (
                <div key={index} className={`h-10 w-10 rounded flex items-center justify-center ${reverseSlotIndex < images.length && shouldRenderImage ? "" : "border border-dashed border-[#362bba]"} `} >
                  {shouldRenderImage && (
                    <img src={images[imagePosition]} alt="integration" className={`h-10 w-10 transition-transform duration-700 ${shouldRenderImage ? "animate-flip" : ""}`} />
                  )
                  }
                </div>
              );
            })}
          </div>


          <div className="absolute flex items-center justify-center top-1/2 transform -translate-y-1/2 gap-16">
            <div className="flex items-end gap-12">
              <div className="bg-[#533afd] h-9 px-4 rounded flex items-center justify-center mb-2">
                <p className="text-[#f2f7fe] text-sm">App Marketplace</p>
              </div>
              <div className="bg-[linear-gradient(288.31deg,#0d1738_-6.87%,#4032c8_105.95%)] h-20 w-20 px-4 rounded flex items-center justify-center ms-4 me-12">
                <p className="text-[#f2f7fe] text-md font-bold ">stripe</p>
              </div>
              <div className="bg-[#533afd] h-9 px-4 rounded flex items-center justify-center mb-2">
                <p className="text-[#f2f7fe] text-sm">Data Pipeline</p>
              </div>
            </div>
          </div>
          <div
            className={`absolute right-[20%]
        h-10 w-10 rounded text-sm font-medium flex items-center justify-center mt-8`}
          >
            <img src={traySets[activeIndex].dataPipelineImage} alt="integration" className={`h-10 w-10 transition-transform duration-700 ${isDataPipelineFlipped ? "animate-flip" : ""}`} />
          </div>


          <div className="absolute flex items-center justify-center top-3/4 transform -translate-y-3/4 gap-16 ">
            <div className="bg-[#533afd] h-9 px-4 rounded flex items-center justify-center ">
              <p className="text-[#f2f7fe] text-sm">Orchestration</p>
            </div>
          </div>
          <div className="absolute top-[77%] left-[49%] h-18 border-l border-dashed border-[#362bba] rotate-12" />
          <div className="absolute top-[77%] right-[49%] h-18 border-l border-dashed border-[#362bba] -rotate-12" />
          <div className="absolute top-3/4 left-[47%] h-24 border-l border-dashed border-[#362bba] transform rotate-45" />
          <div className="absolute top-3/4 right-[47%] h-24 border-l border-dashed border-[#362bba] transform rotate-135" />
          
          <div className="absolute bottom-0 flex items-center gap-3">
            {Array.from({ length: 4 }).map((_, index) => {
              const totalPSPs = traySets[activeIndex].numberOfPSPs;
              const shouldShow = index < totalPSPs && index < pspIndex;

              return (
                <div key={index} className={`rounded ${shouldShow
                  ? "bg-[#2c2484] border border-[#2c2484] "
                  : "bg-transparent border border-dashed border-[#362bba]"
                  }
        `}>
                  <div
                    className={`
          h-10 w-10 rounded text-sm font-medium 
          flex items-center justify-center
          transition-all duration-700
          ${shouldShow
                        ? "bg-[#2c2484] border border-[#2c2484] animate-in"
                        : "bg-transparent border border-dashed border-[#362bba] animate-out"
                      }
        `}
                  >
                    {shouldShow && (
                      <span className="text-[#f2f7fe] text-sm">
                        PSP
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrchestrationDiagram;