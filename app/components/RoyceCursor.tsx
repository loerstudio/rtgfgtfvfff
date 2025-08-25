"use client";
import { useEffect, useRef, useState } from "react";

export default function RoyceCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let currentX = x;
    let currentY = y;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.tagName === 'A' ||
                           target.getAttribute('role') === 'button';
      setIsHovering(isInteractive);
    };

    const onClick = () => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${currentX - 10}px, ${currentY - 10}px, 0) scale(0.9)`;
      setTimeout(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${currentX - 10}px, ${currentY - 10}px, 0) scale(1)`;
        }
      }, 80);
    };

    // Smooth animation loop like normal cursor
    const animate = () => {
      const ease = 0.25; // Smooth like normal cursor
      currentX += (x - currentX) * ease;
      currentY += (y - currentY) * ease;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 10}px, ${currentY - 10}px, 0)`;
      }
      requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onClick);
    document.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
      document.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className={`royce-premium-cursor ${isHovering ? 'hovering' : ''}`}
      aria-hidden
    />
  );
}