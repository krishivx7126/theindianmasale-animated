"use client";

import { useScroll, useMotionValueEvent, useInView } from "framer-motion";
import { useEffect, useRef, useState, RefObject } from "react";
import Image from "next/image";

const FRAME_COUNT = 200;

interface CanvasSequenceProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export default function CanvasSequence({ sectionRef }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [hasError, setHasError] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  
  const isInView = useInView(sectionRef, { margin: "0px" });

  const currentFrameRef = useRef(0);
  const renderRequestedRef = useRef(false);

  // DECIMATION MATH
  const STEP = Math.max(1, Math.floor(FRAME_COUNT / 60));
  const targetImageCount = Math.floor(FRAME_COUNT / STEP);

  // 1. HARD RENDER 1ST FRAME INSTANTLY ON MOUNT
  useEffect(() => {
    const firstImg = new window.Image();
    firstImg.src = "/images/allmasale/ezgif-frame-001.jpg";
    firstImg.onload = () => {
      if (images.length === 0) {
        requestRender(0, [firstImg]);
      }
    };
    firstImg.onerror = () => setHasError(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. LAZY LOAD ARRAY & GARBAGE COLLECT
  useEffect(() => {
    if (!isInView) {
      if (images.length > 0) {
        setImages([]);
      }
      return;
    }

    const loadedImages: HTMLImageElement[] = new Array(targetImageCount);
    let loadedCount = 0;
    let fallbackTriggered = false;

    for (let i = 0; i < targetImageCount; i++) {
      const originalIndex = Math.min(FRAME_COUNT, (i * STEP) + 1);
      const paddedIndex = originalIndex.toString().padStart(3, "0");

      const img = new window.Image();
      img.src = `/images/allmasale/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedImages[i] = img;
        loadedCount++;
        if (loadedCount === targetImageCount) {
          setImages([...loadedImages]);
        }
      };
      
      img.onerror = () => {
        if (!fallbackTriggered) {
          fallbackTriggered = true;
          setHasError(true);
        }
      };
    }
  }, [isInView, targetImageCount, STEP]); // images array removed to prevent infinite loop

  const requestRender = (index: number, imgArray: HTMLImageElement[]) => {
    currentFrameRef.current = index;
    if (!renderRequestedRef.current) {
      renderRequestedRef.current = true;
      requestAnimationFrame(() => renderFrame(imgArray));
    }
  };

  const renderFrame = (imgArray: HTMLImageElement[]) => {
    renderRequestedRef.current = false;
    
    if (!canvasRef.current || imgArray.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imgArray[currentFrameRef.current] || imgArray[0];
    if (!img) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = cw / 2 - w / 2;
    const y = ch / 2 - h / 2;

    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, x, y, w, h);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0 || hasError || !isInView) return;
    const frameIndex = Math.min(
      targetImageCount - 1,
      Math.max(0, Math.floor(latest * targetImageCount))
    );
    requestRender(frameIndex, images);
  });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = rect.width;
        canvasRef.current.height = rect.height;
        if (images.length > 0) {
          requestRender(currentFrameRef.current, images);
        } else {
          const firstImg = new window.Image();
          firstImg.src = "/images/allmasale/ezgif-frame-001.jpg";
          firstImg.onload = () => requestRender(0, [firstImg]);
        }
      }
    };
    window.addEventListener("resize", handleResize);
    setTimeout(handleResize, 50);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, isInView]);

  if (hasError) {
    return (
      <div className="absolute inset-0 w-full h-full bg-[#050505] pointer-events-none z-10 transition-opacity duration-700">
        <Image 
          src="/images/allmasale/ezgif-frame-001.jpg" 
          alt="The Indian Masale"
          fill
          className="object-cover"
          priority
        />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className={`absolute inset-0 w-full h-full bg-[#050505] pointer-events-none transition-opacity duration-700 ${isInView ? "opacity-100 z-10" : "opacity-0 z-0"}`}
    >
      <canvas ref={canvasRef} className="w-full h-full outline-none" />
    </div>
  );
}
