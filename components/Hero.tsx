import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Container from './ui/Container';
import Button from './ui/Button';
import gsap from 'gsap';
import * as THREE from 'three';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- THREE.JS SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle System (Data Stream)
    const geometry = new THREE.BufferGeometry();
    const count = 2000;
    const positions = new Float32Array(count * 3);
    
    for(let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20; // Spread
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xd3fd50, // Brand Green
      transparent: true,
      opacity: 0.6,
    });
    
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    camera.position.z = 5;

    // Animation Loop
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX - window.innerWidth / 2;
      mouseY = event.clientY - window.innerHeight / 2;
    };

    document.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;

      particles.rotation.y += 0.001;
      particles.rotation.x += (targetY - particles.rotation.x) * 0.05;
      particles.rotation.y += (targetX - particles.rotation.y) * 0.05;
      
      // Stream effect
      const positions = particles.geometry.attributes.position.array as Float32Array;
      for(let i = 1; i < count * 3; i += 3) {
        positions[i] -= 0.02; // Move down
        if(positions[i] < -10) {
          positions[i] = 10;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    
    animate();

    // --- GSAP ANIMATIONS ---
    
    // Title Reveal
    const words = titleRef.current?.innerText.split(' ');
    if (titleRef.current && words) {
        titleRef.current.innerHTML = words.map(word => `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-full will-change-transform title-word">${word}&nbsp;</span></span>`).join('');
    }

    const tl = gsap.timeline({ defaults: { ease: "cubic-bezier(0.16, 1, 0.3, 1)" }});

    tl.to(".title-word", {
        y: 0,
        duration: 1.2,
        stagger: 0.05,
        delay: 0.2
    })
    .fromTo(orbitRef.current, 
        { z: -1000, opacity: 0, rotateY: 90 },
        { z: 0, opacity: 1, rotateY: 0, duration: 1.5 },
        "-=0.8"
    );

    // Parallax on Scroll
    gsap.to(containerRef.current, {
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 200,
        opacity: 0.5
    });

    // Resize Handler
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('mousemove', handleMouseMove);
        // Clean up Three.js
        geometry.dispose();
        material.dispose();
        renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full -z-10" />
      
      {/* 3D Orbit Container */}
      <div ref={orbitRef} className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col items-center justify-center transform-style-3d">
        
        {/* Floating Thumbnails (Orbit 1) */}
        <div className="absolute top-1/4 left-10 md:left-20 w-48 md:w-64 aspect-video bg-dark-800/80 border border-gray-800 rounded-lg transform -rotate-12 translate-z-100 shadow-2xl overflow-hidden hidden md:block animate-float">
            <img src="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&q=80&w=600" alt="Thumbnail 1" className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
        </div>

        {/* Center Content */}
        <div className="text-center relative z-20 mix-blend-screen">
          <div className="inline-flex items-center gap-2 border border-brand-500/30 px-4 py-1.5 rounded-full text-brand-500 text-xs font-mono mb-8 uppercase tracking-widest bg-brand-500/5 backdrop-blur-sm">
             <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
             AI-Powered Velocity
          </div>
          
          <h1 ref={titleRef} className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase">
            Level Up Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Content Velocity</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light tracking-wide">
            High-Conversion Short-Form Clips. <span className="text-brand-500 font-bold">AI-Powered</span>. Human Refined.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}>
              Get Free Content Audit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <button className="text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-brand-500 pb-1">
                View Showreel
            </button>
          </div>
        </div>

      </div>
      
      {/* Background Marquee Text */}
      <div className="absolute bottom-10 w-full overflow-hidden opacity-20 pointer-events-none select-none">
        <div className="whitespace-nowrap animate-marquee text-[10vw] font-black leading-none text-transparent stroke-text">
            VIRAL · VELOCITY · IMPACT · GROWTH · VIRAL · VELOCITY · IMPACT · GROWTH ·
        </div>
      </div>
    </div>
  );
};

export default Hero;