import React, { useEffect, useRef } from 'react';

export default function ParticleText({ text }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let animationFrameId;
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };
    let isFirstLoad = true; // Tracks if it is the initial page load

    const init = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = 300; // Canvas height

      // Set canvas CSS display dimensions
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Set actual canvas draw buffer size scaled for High-DPI screens (Retina)
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // Scale the drawing context to use CSS pixels natively
      ctx.scale(dpr, dpr);

      // Create a temporary off-screen canvas to sample the text pixels at standard scale
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const oCtx = offscreen.getContext('2d');

      // Slightly smaller font size to fit the full word on screen (up to 175px)
      let fontSize = Math.min(width * 0.13, 175); 
      if (width < 640) fontSize = width * 0.15;

      oCtx.fillStyle = 'white';
      oCtx.font = `900 ${fontSize}px Inter, system-ui, sans-serif`;
      oCtx.textAlign = 'left';
      oCtx.textBaseline = 'middle';

      // Move text position slightly to the right
      let startX = 80; 
      if (width >= 1024) startX = 160; 
      else if (width >= 640) startX = 100; 

      const startY = height / 2 + 10;

      // Draw text to off-screen canvas
      oCtx.clearRect(0, 0, width, height);
      oCtx.fillText(text, startX, startY);

      // Get image data to find the pixel grid of the text
      const imageData = oCtx.getImageData(0, 0, width, height);
      const data = imageData.data;
      particles = [];

      // Clean grid step for equal spacing (6px for desktop, 5px for mobile)
      const step = width < 768 ? 5 : 6;
      const centerX = width / 2;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];
          
          if (alpha > 128) {
            let spawnX = x;
            let spawnY = y;

            // Spawn particles far off-screen to left/right on initial load
            if (isFirstLoad) {
              const isLeft = x < centerX;
              spawnX = isLeft 
                ? -Math.random() * 600 - 100 
                : width + Math.random() * 600 + 100;
              spawnY = Math.random() * height;
            }

            particles.push({
              x: spawnX,
              y: spawnY,
              targetX: x,
              targetY: y,
              vx: 0,
              vy: 0,
              offsetX: Math.random() * 100, // Individual random offset for floating wave
              offsetY: Math.random() * 100, // Individual random offset for floating wave
              radius: Math.random() * 1.5 + 1.1, // Varying sizes (1.1px to 2.6px) for organic texture
              color: 'rgba(255, 255, 255, 0.08)', // glowing white watermark color
            });
          }
        }
      }

      isFirstLoad = false; 
      ctx.clearRect(0, 0, width, height);
    };

    const animate = (time) => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Individual organic wave movement (creates the rich, fluid clumping texture they liked)
        const floatX = Math.sin(time * 0.0012 + p.offsetX) * 1.8;
        const floatY = Math.cos(time * 0.0012 + p.offsetY) * 1.8;

        const actualTargetX = p.targetX + floatX;
        const actualTargetY = p.targetY + floatY;

        let dx = actualTargetX - p.x;
        let dy = actualTargetY - p.y;

        // Interaction with mouse
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const distance = Math.sqrt(mdx * mdx + mdy * mdy);

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const angle = Math.atan2(mdy, mdx);
            
            // Push away force
            p.vx -= Math.cos(angle) * force * 2.5;
            p.vy -= Math.sin(angle) * force * 2.5;
          }
        }

        // Slow, fluid glide speed (0.02) and damping (0.90) for beautiful 'slowly slowly' transition
        const springSpeed = 0.02;
        p.vx += dx * springSpeed;
        p.vy += dy * springSpeed;
        
        // Friction damping for fluid, liquid-like movement
        p.vx *= 0.90;
        p.vy *= 0.90;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Draw circles with varying sizes
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animationFrameId = requestAnimationFrame(animate);

    // Track mouse globally relative to the canvas
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', init);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', init);
    };
  }, [text]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-[300px] block pointer-events-none filter blur-[0.5px] md:blur-[1px]"
    />
  );
}
