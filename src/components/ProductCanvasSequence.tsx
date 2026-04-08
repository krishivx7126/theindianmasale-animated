"use client";

import { useScroll, useMotionValueEvent, useInView } from "framer-motion";
import { useEffect, useRef, useState, RefObject } from "react";
import Image from "next/image";

interface ProductCanvasSequenceProps {
  imageFolder: string;
  frameCount: number;
  sectionRef: RefObject<HTMLElement | null>;
}

export default function ProductCanvasSequence({ imageFolder, frameCount, sectionRef }: ProductCanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [hasError, setHasError] = useState(false);
  
  // Track scroll specifically for the provided section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  }); 

  // Pause rendering when entirely off screen
  const isInView = useInView(sectionRef, { margin: "0px" });
  
  const currentFrameRef = useRef(0);
  const renderRequestedRef = useRef(false);

  // DECIMATION MATH: load approx 60 frames to minimize memory
  const STEP = Math.max(1, Math.floor(frameCount / 60));
  const targetImageCount = Math.floor(frameCount / STEP);

  // 1. HARD RENDER 1ST FRAME INSTANTLY ON MOUNT
  useEffect(() => {
    const firstImg = new window.Image();
    firstImg.src = `/images/${imageFolder}/ezgif-frame-001.jpg`;
    firstImg.onload = () => {
      // Force draw frame 1 to canvas instantly to prevent black boxes
      if (images.length === 0) {
        requestRender(0, [firstImg]);
      }
    };
    firstImg.onerror = () => setHasError(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageFolder]);

  // 2. LAZY LOAD ARRAY & GARBAGE COLLECT
  useEffect(() => {
    if (!isInView) {
      // FORCE GARBAGE COLLECTION when leaving viewport
      if (images.length > 0) {
        setImages([]);
      }
      return; // Stop execution
    }

    // IF ENTERING VIEWPORT -> allocate and lazy load frame payloads
    const loadedImages: HTMLImageElement[] = new Array(targetImageCount);
    let loadedCount = 0;
    let fallbackTriggered = false;

    for (let i = 0; i < targetImageCount; i++) {
      const originalIndex = Math.min(frameCount, (i * STEP) + 1);
      const paddedIndex = originalIndex.toString().padStart(3, "0");

      const img = new window.Image();
      img.src = `/images/${imageFolder}/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedImages[i] = img;
        loadedCount++;
        if (loadedCount === targetImageCount) {
          // Spread operator to ensure re-render trigger hook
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
  }, [isInView, imageFolder, frameCount, targetImageCount, STEP]); // Do not put `images` in deps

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

    // Use current index if available, or gracefully fallback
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
        // Paint whatever we currently hold internally or fall back to array 0
        if (images.length > 0) {
          requestRender(currentFrameRef.current, images);
        } else {
          // If empty (garbage collected), hard repaint frame 1 if it's there
          const firstImg = new window.Image();
          firstImg.src = `/images/${imageFolder}/ezgif-frame-001.jpg`;
          firstImg.onload = () => requestRender(0, [firstImg]);
        }
      }
    };
    window.addEventListener("resize", handleResize);
    setTimeout(handleResize, 50); 
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, isInView, imageFolder]);

  if (hasError) {
    return (
      <div className={`absolute inset-0 w-full h-full bg-[#050505] transition-opacity duration-700 pointer-events-none ${isInView ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
        <Image 
          src={`/images/${imageFolder}/ezgif-frame-001.jpg`}
          alt="Product Sequence"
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
      className={`absolute inset-0 w-full h-full bg-[#050505] overflow-hidden pointer-events-none transition-opacity duration-700 ${isInView ? "opacity-100 z-10" : "opacity-0 z-0"}`}
    >
      <canvas ref={canvasRef} className="w-full h-full outline-none" />
    </div>
  );
}
