"use client";

import { useEffect, useState, useRef, useCallback } from 'react';
import { Box } from '@chakra-ui/react';

interface Butterfly {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  wingPhase: number;
  wingSpeed: number;
}

interface ButterflyAnimationProps {
  count?: number;
  maxCount?: number; // Maximum butterflies for performance
  reducedMotion?: boolean; // Respect user's motion preferences
}

export default function ButterflyAnimation({ 
  count = 8, 
  maxCount = 12,
  reducedMotion = false 
}: ButterflyAnimationProps) {
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const animationRef = useRef<number | undefined>(undefined);
  const lastUpdateRef = useRef<number>(0);
  const frameCountRef = useRef<number>(0);

  // Performance optimization: Reduce butterfly count on smaller screens
  const effectiveCount = Math.min(count, maxCount, 
    dimensions.width < 768 ? Math.ceil(count * 0.6) : 
    dimensions.width < 1024 ? Math.ceil(count * 0.8) : 
    count
  );

  // Check for reduced motion preference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsVisible(!mediaQuery.matches && !reducedMotion);
      
      const handleChange = (e: MediaQueryListEvent) => {
        setIsVisible(!e.matches && !reducedMotion);
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [reducedMotion]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    return () => window.removeEventListener('resize', updateDimensions);
  }, [mounted]);

  // Optimized animation loop using requestAnimationFrame
  const animate = useCallback(() => {
    const now = performance.now();
    const deltaTime = now - lastUpdateRef.current;
    
    // Throttle to ~30fps for better performance
    if (deltaTime < 33) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }
    
    lastUpdateRef.current = now;
    frameCountRef.current++;

    setButterflies(prev => prev.map(butterfly => {
      // Skip some butterflies on slower frames for performance
      if (frameCountRef.current % 2 === 0 && butterfly.id % 3 === 0) {
        return butterfly;
      }

      let newX = butterfly.x + butterfly.vx;
      let newY = butterfly.y + butterfly.vy;
      let newVx = butterfly.vx;
      let newVy = butterfly.vy;

      // Bounce off edges with some randomness
      if (newX <= 0 || newX >= dimensions.width) {
        newVx = -newVx + (Math.random() - 0.5) * 0.3;
        newX = Math.max(0, Math.min(dimensions.width, newX));
      }
      if (newY <= 0 || newY >= dimensions.height) {
        newVy = -newVy + (Math.random() - 0.5) * 0.3;
        newY = Math.max(0, Math.min(dimensions.height, newY));
      }

      // Reduced random movement for better performance
      if (frameCountRef.current % 3 === 0) {
        newVx += (Math.random() - 0.5) * 0.05;
        newVy += (Math.random() - 0.5) * 0.05;
      }

      // Limit speed
      const maxSpeed = 2.5;
      const speed = Math.sqrt(newVx * newVx + newVy * newVy);
      if (speed > maxSpeed) {
        newVx = (newVx / speed) * maxSpeed;
        newVy = (newVy / speed) * maxSpeed;
      }

      return {
        ...butterfly,
        x: newX,
        y: newY,
        vx: newVx,
        vy: newVy,
        rotation: butterfly.rotation + butterfly.rotationSpeed,
        wingPhase: butterfly.wingPhase + butterfly.wingSpeed,
      };
    }));

    animationRef.current = requestAnimationFrame(animate);
  }, [dimensions]);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0 || !isVisible) return;

    // Initialize butterflies with optimized properties
    const initialButterflies: Butterfly[] = Array.from({ length: effectiveCount }, (_, i) => ({
      id: i,
      x: Math.random() * dimensions.width,
      y: Math.random() * dimensions.height,
      vx: (Math.random() - 0.5) * 1.5, // Reduced speed
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 0.4 + 0.6, // 0.6 to 1 (slightly larger minimum)
      opacity: Math.random() * 0.3 + 0.7, // 0.7 to 1 (higher minimum)
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2, // Reduced rotation speed
      wingPhase: Math.random() * Math.PI * 2,
      wingSpeed: Math.random() * 0.2 + 0.1, // 0.1 to 0.3 (slower wing speed)
    }));

    setButterflies(initialButterflies);

    // Start animation loop
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [effectiveCount, dimensions, isVisible, animate]);

  // Pause animation when tab is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      } else if (isVisible && butterflies.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isVisible, butterflies.length, animate]);

  if (!mounted || dimensions.width === 0 || dimensions.height === 0 || !isVisible) return null;

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      width="100vw"
      height="100vh"
      pointerEvents="none"
      zIndex={1}
      overflow="hidden"
      willChange="transform" // Optimize for GPU acceleration
    >
      {butterflies.map(butterfly => {
        const wingFlap = Math.sin(butterfly.wingPhase);
        const leftWingRotation = wingFlap * 20; // Reduced from 30 to 20
        const rightWingRotation = -wingFlap * 20;
        
        // Calculate direction based on velocity
        const movementAngle = Math.atan2(butterfly.vy, butterfly.vx) * (180 / Math.PI) + 90;
        
        return (
          <Box
            key={butterfly.id}
            position="absolute"
            left={`${butterfly.x}px`}
            top={`${butterfly.y}px`}
            transform={`translate3d(-50%, -50%, 0) rotate(${movementAngle}deg) scale(${butterfly.size})`}
            opacity={butterfly.opacity}
            width="20px"
            height="16px"
            style={{
              willChange: 'transform', // Optimize for GPU acceleration
              backfaceVisibility: 'hidden', // Prevent flickering
            }}
          >
            <svg
              width="28"
              height="24"
              viewBox="0 0 28 24"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                willChange: 'transform',
              }}
            >
              {/* Butterfly Body */}
              <ellipse
                cx="14"
                cy="12"
                rx="1"
                ry="10"
                fill="white"
                opacity="0.9"
              />
              
              {/* Left Wing - Optimized path */}
              <path
                d="M14 8 C10 3, 4 2, 2 6 C1 8, 2 10, 4 11 C5 12, 6 13, 7 15 C6 16, 5 17, 5 19 C5 20, 6 21, 8 20 C10 19, 12 17, 14 16 Z"
                fill="white"
                opacity="0.85"
                style={{
                  transformOrigin: '14px 12px',
                  transform: `rotate(${leftWingRotation}deg)`,
                  willChange: 'transform',
                }}
              />
              
              {/* Right Wing - Optimized path */}
              <path
                d="M14 8 C18 3, 24 2, 26 6 C27 8, 26 10, 24 11 C23 12, 22 13, 21 15 C22 16, 23 17, 23 19 C23 20, 22 21, 20 20 C18 19, 16 17, 14 16 Z"
                fill="white"
                opacity="0.85"
                style={{
                  transformOrigin: '14px 12px',
                  transform: `rotate(${rightWingRotation}deg)`,
                  willChange: 'transform',
                }}
              />
              
              {/* Antennae */}
              <path
                d="M13 3 Q12 2, 11 3 M15 3 Q16 2, 17 3"
                stroke="white"
                strokeWidth="0.5"
                fill="none"
                opacity="0.8"
              />
            </svg>
          </Box>
        );
      })}
    </Box>
  );
}
