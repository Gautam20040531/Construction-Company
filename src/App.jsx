import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  FaBuilding, FaBars, FaTimes, FaGlobe, FaHardHat, 
  FaClipboardList, FaDraftingCompass, FaTractor, FaPaintRoller,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaAward, FaUsers, FaCheckCircle,
  FaShieldAlt, FaDollarSign, FaWrench, FaLeaf, FaClock, FaCheckDouble, FaBriefcase
} from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Global Page Animation Variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } 
  },
  exit: { 
    opacity: 0, 
    y: -20, 
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } 
  }
};

const PageWrapper = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    style={{ width: '100%' }}
  >
    {children}
  </motion.div>
);

// Animated Counter Component using GSAP
const AnimatedCounter = ({ endValue, duration = 1.5, suffix = "" }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const obj = { value: 0 };
    const tween = gsap.to(obj, {
      value: endValue,
      duration: duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none none"
      },
      onUpdate: () => {
        el.innerText = Math.floor(obj.value) + suffix;
      }
    });

    return () => {
      tween.kill();
    };
  }, [endValue, duration, suffix]);

  return <span ref={elementRef} style={{ fontWeight: '800', fontSize: '2.5rem', color: 'var(--primary-accent)' }}>0{suffix}</span>;
};

// ----------------------------------------------------
// Reusable Blueprint Banner Component (Transparent background overlay)
// ----------------------------------------------------
const BlueprintBanner = ({ title, subtitle }) => {
  return (
    <section 
      style={{
        background: 'linear-gradient(135deg, rgba(240, 249, 255, 0.45) 0%, rgba(241, 245, 249, 0.75) 100%)',
        padding: '70px 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-glass)'
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <h1 className="mb-2 text-gradient-gold" style={{ fontSize: '3rem' }}>{title}</h1>
        <p className="text-light" style={{ maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem' }}>{subtitle}</p>
      </div>
    </section>
  );
};

// ----------------------------------------------------
// Global Interactive Blueprint Canvas Component (Fixed background)
// ----------------------------------------------------
const GlobalBlueprintCanvas = () => {
  const canvasRef = useRef(null);
  // Use refs instead of state so updates never trigger re-renders/restart the draw loop
  const mousePosRef = useRef({ x: -1000, y: -1000 });
  const scrollYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // ---- Event listeners (mutate refs, no setState) ----
    const handleMouseMove = (e) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseLeave = () => {
      mousePosRef.current = { x: -1000, y: -1000 };
    };
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseout', (e) => {
      if (e.relatedTarget === null) handleMouseLeave();
    });

    // ---- Canvas resize ----
    const resizeCanvas = () => {
      canvas.width = window.innerWidth * (window.devicePixelRatio || 1);
      canvas.height = window.innerHeight * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let time = 0;

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Read latest values from refs — no re-render needed
      const scrollY = scrollYRef.current;
      const mouseX = mousePosRef.current.x;
      const mouseY = mousePosRef.current.y;

      ctx.clearRect(0, 0, w, h);

      time += 0.025;

      // 1. Blueprint Grid Paper
      const gridSpacing = 60;
      const offsetX = 0;
      const offsetY = -(scrollY % gridSpacing);

      ctx.strokeStyle = 'rgba(15, 23, 42, 0.055)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX; x < w; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = offsetY; y < h; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Intersections dots
      ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
      for (let x = offsetX; x < w; x += gridSpacing) {
        for (let y = offsetY; y < h; y += gridSpacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Dynamic blueprint drawing elements positioned at various scroll offsets (Desktop Only)
      if (w > 768) {
        ctx.lineWidth = 1.5;

        const isVisible = (worldY, buffer = 250) => {
          const screenY = worldY - scrollY;
          return screenY > -buffer && screenY < h + buffer;
        };

        const cycle = (Math.sin(time * 0.5) + 1) / 2;

        // Compass (Top left - Hero area)
        if (isVisible(160)) {
          const cx = 80;
          const cy = 160 - scrollY;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.beginPath();
          ctx.arc(cx, cy, 30, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(217, 119, 6, 0.75)';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          const compassAngle = time * 0.15;
          ctx.lineTo(cx + Math.cos(compassAngle) * 25, cy + Math.sin(compassAngle) * 25);
          ctx.stroke();

          ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
          ctx.font = '7px monospace';
          ctx.fillText("N", cx - 3, cy - 35);
          ctx.fillText("SCALE 1:200", cx - 22, cy + 40);
        }

        // 2b. Left Skyscraper under construction (Hero left backdrop watermark)
        if (isVisible(360, 350)) {
          const cx = 160;
          const cy = 450 - scrollY;
          const buildHeight = 240;
          const buildWidth = 140;
          
          // Construction progress loop (slowing down slightly to allow visual digestion)
          const progress = (Math.sin(time * 0.35) + 1) / 2;
          const currentHeight = buildHeight * progress;

          // Foundation concrete pad
          ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
          ctx.fillRect(cx - buildWidth/2 - 15, cy, buildWidth + 30, 6);

          // 4 Vertical Steel Columns (Rising dynamically)
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          [cx - 70, cx - 20, cx + 20, cx + 70].forEach(x => {
            ctx.moveTo(x, cy);
            ctx.lineTo(x, cy - currentHeight);
          });
          ctx.stroke();

          // Horizontal concrete floor slabs & bracing (Drawn dynamically as building grows)
          const numFloors = 5;
          const floorSpacing = buildHeight / numFloors;

          for (let f = 1; f <= numFloors; f++) {
            const floorY = cy - f * floorSpacing;
            // Draw floor only if construction height has reached/passed it
            if (currentHeight >= f * floorSpacing) {
              // Thick concrete floor slab
              ctx.strokeStyle = 'rgba(15, 23, 42, 0.32)';
              ctx.lineWidth = 3.5;
              ctx.beginPath();
              ctx.moveTo(cx - 70, floorY);
              ctx.lineTo(cx + 70, floorY);
              ctx.stroke();

              // Diagonal cross bracing (Truss cells)
              ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              // Left cell bracing
              ctx.moveTo(cx - 70, floorY + floorSpacing);
              ctx.lineTo(cx - 20, floorY);
              ctx.moveTo(cx - 20, floorY + floorSpacing);
              ctx.lineTo(cx - 70, floorY);
              // Right cell bracing
              ctx.moveTo(cx + 20, floorY + floorSpacing);
              ctx.lineTo(cx + 70, floorY);
              ctx.moveTo(cx + 70, floorY + floorSpacing);
              ctx.lineTo(cx + 20, floorY);
              ctx.stroke();

              // Glass window cladding subdivisions (Fitted once floor framing completes)
              if (progress > (f / numFloors) + 0.08) {
                ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)'; // Amber/Gold windows
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                // Vertical window divisions in central bay
                for (let wx = cx - 14; wx <= cx + 14; wx += 7) {
                  ctx.moveTo(wx, floorY + floorSpacing);
                  ctx.lineTo(wx, floorY);
                }
                ctx.stroke();
              }
            }
          }

          // Active climbing construction derrick crane (Sits on active building edge!)
          const craneX = cx + 15;
          const craneY = cy - currentHeight;

          ctx.strokeStyle = 'rgba(217, 119, 6, 0.72)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          // rigging mast
          ctx.moveTo(craneX, craneY);
          ctx.lineTo(craneX, craneY - 24);
          ctx.stroke();

          // rotating jib boom
          const bAngle = Math.sin(time * 0.8) * 0.4 - 0.2;
          ctx.save();
          ctx.translate(craneX, craneY - 24);
          ctx.rotate(bAngle);
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.8)';
          ctx.beginPath();
          ctx.moveTo(-12, 0);
          ctx.lineTo(35, 0);
          ctx.moveTo(25, 0);
          ctx.lineTo(25, 12); // load cable
          ctx.stroke();

          // Steel I-beam load
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(17, 12);
          ctx.lineTo(33, 12);
          ctx.stroke();
          ctx.restore();

          // Blueprint dimension tags & live labels
          ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
          ctx.font = '8px monospace';
          ctx.fillText(`EL: +${(75 * progress).toFixed(1)}m`, cx + 80, cy - currentHeight);
          ctx.fillText(`STAGE: ${progress < 0.25 ? 'FOUNDATION' : progress < 0.75 ? 'FRAMING' : progress < 0.95 ? 'CLADDING' : 'COMPLETED'}`, cx - 70, cy + 18);
        }

        // Tower Crane (Right side - Hero area, single focus crane)
        // Set at Y = 500 to sit cleanly in the bottom-right corner of the first fold on load
        if (isVisible(500, 300)) {
          const cx = w - 160;
          const cy = 500 - scrollY;

          // Mast Columns (Left and Right pillars)
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
          ctx.beginPath();
          ctx.moveTo(cx - 10, cy + 150);
          ctx.lineTo(cx - 10, cy - 80);
          ctx.moveTo(cx + 10, cy + 150);
          ctx.lineTo(cx + 10, cy - 80);
          ctx.moveTo(cx - 20, cy + 150);
          ctx.lineTo(cx + 20, cy + 150); // foundation plate
          ctx.stroke();

          // Criss-cross lattice mast bracing
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.beginPath();
          for (let y = cy - 80; y < cy + 150; y += 30) {
            ctx.moveTo(cx - 10, y);
            ctx.lineTo(cx + 10, y + 30);
            ctx.moveTo(cx + 10, y);
            ctx.lineTo(cx - 10, y + 30);
          }
          ctx.stroke();

          const jibAngle = Math.sin(time * 0.15) * 0.4;
          ctx.save();
          ctx.translate(cx, cy - 80);
          ctx.rotate(jibAngle);

          // Tower crane Jib (Gold lattice boom)
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.75)';
          ctx.beginPath();
          // Counterweight jib (left)
          ctx.moveTo(0, 0);
          ctx.lineTo(-50, 0);
          ctx.lineTo(-50, -8);
          ctx.closePath();
          // Working jib (right)
          ctx.moveTo(0, 0);
          ctx.lineTo(160, 0);
          ctx.lineTo(0, -16); // peak
          ctx.lineTo(-50, 0);
          ctx.stroke();

          // Peak guidewire rigging
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.3)';
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.lineTo(130, 0);
          ctx.moveTo(0, -16);
          ctx.lineTo(-45, 0);
          ctx.stroke();

          // Panning Trolley
          const trolleyX = 30 + cycle * 100;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.5)';
          ctx.beginPath();
          ctx.rect(trolleyX - 4, -2, 8, 4);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
          ctx.fill();

          // Hoisting Cable
          ctx.beginPath();
          ctx.moveTo(trolleyX, 2);
          ctx.lineTo(trolleyX, 35 + Math.sin(time) * 15);
          ctx.stroke();

          // Curved Crane Hook
          const hookY = 35 + Math.sin(time) * 15;
          ctx.beginPath();
          ctx.arc(trolleyX, hookY + 3, 2.5, 0, Math.PI * 1.3);
          ctx.stroke();

          ctx.restore();
        }

        // Rotating Gears (Left side - Expertise Area)
        if (isVisible(1050)) {
          const gx = 120;
          const gy = 1050 - scrollY;

          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(time * 0.3);
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
          ctx.beginPath();
          ctx.arc(0, 0, 24, 0, Math.PI * 2);
          for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
            ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
            ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30);
          }
          ctx.stroke();
          ctx.restore();

          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.beginPath();
          ctx.rect(gx - 80, gy - 8, 50, 16);
          ctx.moveTo(gx - 30, gy);
          ctx.lineTo(gx - 30 + 40 * cycle, gy);
          ctx.stroke();

          ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
          ctx.font = '7px monospace';
          ctx.fillText("GEAR HUB L1", gx - 75, gy + 22);
        }

        // Truss Beam Structure (Right side - Process Area)
        if (isVisible(1650)) {
          const tx = w - 160;
          const ty = 1650 - scrollY;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.beginPath();
          ctx.rect(tx - 60, ty - 15, 120, 30);
          for (let x = tx - 60; x < tx + 60; x += 30) {
            ctx.moveTo(x, ty - 15);
            ctx.lineTo(x + 30, ty + 15);
            ctx.moveTo(x + 30, ty - 15);
            ctx.lineTo(x, ty + 15);
          }
          ctx.stroke();

          ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
          ctx.font = '7px monospace';
          ctx.fillText("SPAN = 30.0m", tx - 30, ty - 22);
        }
      }

      // 3. Global cursor coordinate crosshair reticle
      if (mouseX > 0 && mouseY > 0 && mouseX < w && mouseY < h) {
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.3)';
        ctx.lineWidth = 1;

        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mouseX, 0);
        ctx.lineTo(mouseX, h);
        ctx.moveTo(0, mouseY);
        ctx.lineTo(w, mouseY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(217, 119, 6, 0.85)';
        ctx.font = '8px monospace';
        ctx.fillText(`X:${mouseX.toFixed(0)} Y:${(mouseY + scrollY).toFixed(0)}`, mouseX + 8, mouseY - 8);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        pointerEvents: 'none', 
        zIndex: 99 
      }} 
    />
  );
};

// ----------------------------------------------------
// Home Page Component
// ----------------------------------------------------
const Home = () => {
  return (
    <PageWrapper>
      <title>BuildCorp | Premier Commercial Construction & Land Development</title>
      <meta name="description" content="BuildCorp Construction offers premier commercial building, project management, and land development services with a legacy of excellence for over 20 years." />
      <meta name="keywords" content="construction company, commercial builder, land development, project management, general contractor" />

      {/* Local Business Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "name": "BuildCorp Construction",
          "image": "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
          "@id": "https://www.buildcorp-construction.example.com/#organization",
          "url": "https://www.buildcorp-construction.example.com",
          "telephone": "(555) 123-4567",
          "priceRange": "$$$",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Builder Way",
            "addressLocality": "Construct City",
            "addressRegion": "ST",
            "postalCode": "12345",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 40.7128,
            "longitude": -74.0060
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "17:00"
          }
        })}
      </script>

      {/* Hero Section with Transparent Background */}
      <section 
        className="hero" 
        style={{
          background: 'linear-gradient(135deg, rgba(240, 249, 255, 0.2) 0%, rgba(241, 245, 249, 0.4) 100%)',
          padding: '160px 0 100px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="glow-backdrop" style={{ top: '-10%', left: '20%' }}></div>
        <div className="glow-backdrop" style={{ bottom: '-10%', right: '20%' }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              Building the <span className="text-gradient-gold">Future</span>,<br />
              Restoring the <span style={{ color: 'var(--text-secondary)' }}>Past</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '850px', margin: '0 auto 2.5rem' }}
          >
            Premier construction and land development services delivering excellence, innovation, and sustainability to every project.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center' }}
          >
            <Link to="/projects" className="btn btn-primary">Our Projects</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </motion.div>

          {/* Stats Bar */}
          <div style={{ marginTop: '80px' }}>
            <div className="grid grid-3" style={{ gap: '1.5rem' }}>
              {[
                { label: 'Years Experience', end: 20, suffix: '+', icon: <FaAward style={{ color: 'var(--primary-accent)' }} /> },
                { label: 'Projects Completed', end: 350, suffix: '+', icon: <FaCheckCircle style={{ color: 'var(--primary-accent)' }} /> },
                { label: 'Client Centric', end: 100, suffix: '%', icon: <FaUsers style={{ color: 'var(--primary-accent)' }} /> }
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass-panel" 
                  style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', textAlign: 'left' }}
                >
                  <div style={{ fontSize: '2.2rem' }}>{stat.icon}</div>
                  <div>
                    <div style={{ lineHeight: 1 }}>
                      <AnimatedCounter endValue={stat.end} suffix={stat.suffix} />
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '600' }}>{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="text-center mb-6">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Core Expertise</h2>
            <p className="text-light" style={{ maxWidth: '650px', margin: '0 auto' }}>
              Comprehensive engineering and structural solutions tailored to meet exact standards and rigorous safety parameters.
            </p>
          </div>

          <div className="grid grid-3">
            {[
              { title: 'Commercial Construction', icon: <FaBuilding />, desc: 'Specializing in mid-to-high rise office complexes, structural steel setups, retail centers, and custom logistics assets built with green certifications.' },
              { title: 'Land Development', icon: <FaTractor />, desc: 'Transforming acreage into master-planned residential and commercial sub-divisions, taking care of soil compaction, grading, and environmental zoning checks.' },
              { title: 'Project Management', icon: <FaClipboardList />, desc: 'Rigorous end-to-end administration, utilizing BIM models for precise timeline predictions, contractor oversight, and zero-accident site enforcement.' }
            ].map((service, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-panel"
                style={{ borderTop: '4px solid var(--primary-accent)' }}
              >
                <div style={{ color: 'var(--primary-accent)', fontSize: '2.5rem', marginBottom: '1.25rem' }}>{service.icon}</div>
                <h3 className="mb-2" style={{ fontSize: '1.35rem' }}>{service.title}</h3>
                <p className="text-light" style={{ fontSize: '0.95rem' }}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)' }}>
        <div className="container">
          <div className="text-center mb-6">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Choose BuildCorp</h2>
            <p className="text-light" style={{ maxWidth: '650px', margin: '0 auto' }}>
              We bring structure, safety, and predictability to the construction process.
            </p>
          </div>

          <div className="grid grid-4">
            {[
              { title: 'Certified Safety', icon: <FaShieldAlt />, desc: 'Full-time OSHA-30 site supervisors executing strict weekly safety audits to maintain our zero-accident record.' },
              { title: 'Predictable Budgets', icon: <FaDollarSign />, desc: 'BIM-supported estimations provide transparent bidding, fixed price options, and mitigation of change orders.' },
              { title: 'Skilled Engineering', icon: <FaWrench />, desc: 'Licensed structural engineers, project designers, and technicians coordinating every framing calculation.' },
              { title: 'Sustainable Methods', icon: <FaLeaf />, desc: 'Active LEED alignment, material recycling protocols, and integration of high-efficiency building envelopes.' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-panel"
                style={{ padding: '1.75rem', textAlign: 'center' }}
              >
                <div style={{ color: 'var(--primary-accent)', fontSize: '2rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 className="mb-2" style={{ fontSize: '1.15rem' }}>{feature.title}</h3>
                <p className="text-light" style={{ fontSize: '0.85rem' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="text-center mb-6">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Structured Process</h2>
            <p className="text-light" style={{ maxWidth: '650px', margin: '0 auto' }}>
              Every successful build relies on meticulous planning and structured implementation steps.
            </p>
          </div>

          <div className="grid grid-4" style={{ gap: '2rem' }}>
            {[
              { num: '01', title: 'Consultation & Feasibility', desc: 'Analyzing zoning constraints, site parameters, utilities routing, and creating initial budget scopes.' },
              { num: '02', title: 'Pre-Construction Planning', desc: 'Coordinating CAD blueprints, structural calculations, soil stress modeling, and material staging logs.' },
              { num: '03', title: 'Active Execution', desc: 'Deploying heavy equipment, core structural framing, concrete foundation pours, and daily safety sweeps.' },
              { num: '04', title: 'Handover & Sign-Off', desc: 'Full building systems test, final inspections, punch list resolution, and document delivery.' }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="timeline-card"
                style={{ padding: '2rem 1.75rem', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ 
                  color: 'var(--primary-accent)', 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: '900', 
                  fontSize: '4.5rem', 
                  opacity: 0.08, 
                  position: 'absolute', 
                  top: '-15px', 
                  right: '10px',
                  pointerEvents: 'none'
                }}>
                  {step.num}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <span style={{ 
                    background: 'rgba(217, 119, 6, 0.1)', 
                    color: 'var(--primary-accent)', 
                    fontWeight: '700', 
                    fontSize: '0.8rem', 
                    padding: '3px 9px', 
                    borderRadius: '20px' 
                  }}>
                    Step {step.num}
                  </span>
                </div>
                <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: '700' }}>{step.title}</h3>
                <p className="text-light" style={{ fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Sectors We Serve */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)' }}>
        <div className="container">
          <div className="text-center mb-6">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Market Sectors We Serve</h2>
            <p className="text-light" style={{ maxWidth: '650px', margin: '0 auto' }}>
              From high-capacity transit terminals to medical centers, we specialize in diverse building sectors.
            </p>
          </div>

          <div className="grid grid-3">
            {[
              { title: 'Commercial Office Spaces', desc: 'Custom workspace architectures, multi-story structural framing, energy-efficient concrete envelopes, and modern layout configurations.' },
              { title: 'Industrial & Logistics Warehouses', desc: 'Large-scale steel trusses, high-bay inventory structures, soil-stabilized floor slabs, and heavy loading docks.' },
              { title: 'Healthcare & Biotech Facilities', desc: 'Cleanrooms, hospital wings, emergency corridors, diagnostic suites, and mechanical backup systems compliance.' },
              { title: 'Civil Infrastructure Works', desc: 'Subway link integrations, bridge abutments, stormwater retention basins, and comprehensive municipal utility routing.' },
              { title: 'Retail Plazas & Malls', desc: 'Mixed-use commercial grids, pedestrian walkways, complex parking structures, and custom tenant framing specifications.' },
              { title: 'Multi-Family Residential Parks', desc: 'High-density grading, structural steel townhomes, earthwork grading, and sustainable landscape integrations.' }
            ].map((sector, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-panel"
                style={{ padding: '2rem' }}
              >
                <h3 className="mb-2" style={{ fontSize: '1.25rem' }}>{sector.title}</h3>
                <p className="text-light" style={{ fontSize: '0.9rem' }}>{sector.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Compliance & Metrics */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-3" style={{ fontSize: '2.3rem' }}>Safety Metrics & Rigid OSHA Compliance</h2>
              <p className="text-light mb-3">
                At BuildCorp, site safety is built directly into our operational guidelines. Every superintendent holds OSHA-30 certifications, coordinating daily site meetings (toolbox talks) to inspect hazards, equipment load capacities, and structural concrete framing integrity.
              </p>
              <p className="text-light mb-4">
                Our proactive measures reflect directly in our industry metrics, keeping our operations running smoothly without delays:
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { title: '0.68 EMR Rating', desc: 'Significantly below the construction industry average rating of 1.0, representing superior safety management.' },
                  { title: '500,000+ Safe Man-Hours', desc: 'Completed consecutive structural steel and concrete operations with zero lost-time accidents.' },
                  { title: 'OSHA-30 Credentials', desc: '100% of our on-site foremen and supervisors hold active safety licensing.' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <FaCheckCircle style={{ color: 'var(--primary-accent)', fontSize: '1.25rem', marginTop: '3px', flexShrink: 0 }} />
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{item.title}</h4>
                      <p className="text-light" style={{ fontSize: '0.85rem' }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border-glass)' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Construction supervisor directing safety checklist on active site" 
                style={{ width: '100%', display: 'block' }}
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Materials & Sustainability */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)' }}>
        <div className="container">
          <div className="glass-panel" style={{ padding: '3.5rem 3rem', textAlign: 'center' }}>
            <h2 className="mb-3" style={{ fontSize: '2.2rem' }}>Quality Materials Sourcing & Carbon Compliance</h2>
            <p className="text-light" style={{ maxWidth: '800px', margin: '0 auto 2.5rem', fontSize: '1.05rem' }}>
              We collaborate exclusively with certified local concrete mixers and structural steel mills to deliver building components that meet or exceed regional wind and seismic load resistance guidelines.
            </p>
            <div className="grid grid-3" style={{ gap: '2rem', textAlign: 'left' }}>
              {[
                { title: '4000+ PSI Concrete', desc: 'Tested and certified for columns, foundations, and deep grade structural piles.' },
                { title: 'A572 Grade Steel', desc: 'High-strength structural steel beams for skyscrapers, retail malls, and industrial joists.' },
                { title: 'USGBC Green Methods', desc: 'Recycling 85% of excavation debris and prioritizing low-carbon cement aggregates.' }
              ].map((mat, idx) => (
                <div key={idx} style={{ borderLeft: '3px solid var(--primary-accent)', paddingLeft: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{mat.title}</h4>
                  <p className="text-light" style={{ fontSize: '0.85rem' }}>{mat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)' }}>
        <div className="container">
          <h2 className="text-center mb-6" style={{ fontSize: '2.2rem' }}>What Our Partners Say</h2>
          <div className="grid grid-2">
            {[
              { quote: "BuildCorp completed our logistics center ahead of schedule. Their BIM estimations were incredibly accurate, resulting in zero budget changes. Truly professional team.", author: "Marcus Thorne", company: "Apex Logistics Corp" },
              { quote: "The grading and preparation work on our residential community were exceptional. The sub-soil retaining system they designed completely eliminated our erosion concerns.", author: "Elena Rossi", company: "Greenfield Development Group" }
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-panel"
                style={{ position: 'relative' }}
              >
                <p className="text-light mb-3" style={{ fontStyle: 'italic', fontSize: '1.05rem' }}>"{t.quote}"</p>
                <h4 style={{ color: 'var(--text-primary)' }}>{t.author}</h4>
                <p className="text-light" style={{ fontSize: '0.85rem', color: 'var(--primary-accent)', fontWeight: '600' }}>{t.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// ----------------------------------------------------
// About Page Component
// ----------------------------------------------------
const About = () => {
  return (
    <PageWrapper>
      <title>About Us | BuildCorp Construction</title>
      <meta name="description" content="Learn about BuildCorp's legacy of excellence, our history, our safety records, and the core values that drive our commercial general contracting works." />

      <BlueprintBanner 
        title="About BuildCorp" 
        subtitle="Learn about BuildCorp's legacy of excellence, our safety records, and the core values that drive our commercial general contracting works." 
        drawType="about" 
      />

      {/* Intro */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px', paddingBottom: 0 }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="mb-3" style={{ fontSize: '2rem' }}>A Legacy of Construction Excellence</h2>
              <p className="mb-3 text-light">
                Founded in 2005, BuildCorp started as a specialized earthworks and grading contractor in Construct City. Over two decades, we have scaled our operations into a premier commercial design-build enterprise, directing complex projects in major civil sectors.
              </p>
              <p className="text-light">
                Today, we direct multi-million dollar structural projects with a dedicated workforce of licensed engineers, planners, and safety supervisors. Our commitment remains identical: absolute transparency, rigid OSHA safety guidelines, and exceptional builds that serve our community stakeholders.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border-glass)' }}
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="BuildCorp historical construction site showing structural steel assembly" 
                loading="lazy" 
                style={{ width: '100%', display: 'block' }} 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Operating Values (SEO and Content Addition) */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
        <div className="container">
          <h2 className="text-center mb-6" style={{ fontSize: '2.2rem' }}>Our Core Operating Principles</h2>
          <div className="grid grid-3">
            {[
              { title: 'Integrity in Bidding', desc: 'We utilize open-book bidding processes, providing detailed cost breakdowns. Clients see exactly where structural resources are allocated, eliminating hidden management fees.' },
              { title: 'BIM & Technical Innovation', desc: 'Every layout is mapped inside 3D Building Information Modeling (BIM) databases. By running stress simulations, we check for piping and structural conflicts before breaking ground.' },
              { title: 'LEED Carbon Alignment', desc: 'Our projects prioritize structural concrete with recycled aggregates and energy-efficient building envelopes, keeping carbon emissions and thermal utility bills low.' }
            ].map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel"
                style={{ padding: '2rem' }}
              >
                <h3 className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--primary-accent)' }}>{val.title}</h3>
                <p className="text-light" style={{ fontSize: '0.9rem' }}>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)' }}>
        <div className="container">
          <h2 className="text-center mb-6" style={{ fontSize: '2.2rem' }}>Our History & Milestones</h2>
          <div className="grid grid-4" style={{ gap: '2rem' }}>
            {[
              { year: '2005', title: 'Groundbreaking Foundation', desc: 'BuildCorp is incorporated in Construct City with 5 employees focusing on residential site grading and sub-soil compaction logs.' },
              { year: '2012', title: 'Commercial General Contracting', desc: 'Scaled operations to commercial structural steel frames, opening our dedicated local engineering headquarters.' },
              { year: '2019', title: 'Green Infrastructure Framework', desc: 'Launched our sustainable framework, integrating USGBC green guidelines and low-carbon cement aggregates.' },
              { year: '2026', title: 'Skyline Achievement Award', desc: 'Honored with the regional engineering award for the complex Downtown Metro Tower project, finished ahead of schedule.' }
            ].map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-panel"
                style={{ borderTop: '4px solid var(--primary-accent)', padding: '1.5rem' }}
              >
                <div style={{ fontWeight: '800', fontSize: '1.75rem', color: 'var(--primary-accent)', fontFamily: 'var(--font-heading)' }}>
                  {milestone.year}
                </div>
                <h4 className="mb-1" style={{ fontSize: '1.1rem' }}>{milestone.title}</h4>
                <p className="text-light" style={{ fontSize: '0.85rem' }}>{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Team Section */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <h2 className="text-center mb-6" style={{ fontSize: '2.2rem' }}>Meet Our Leadership Team</h2>
          <p className="text-center text-light mb-6" style={{ maxWidth: '650px', margin: '0 auto 3rem' }}>
            Decades of combined engineering and site management expertise guiding BuildCorp towards peak quality and zero-accident sites.
          </p>

          <div className="grid grid-3">
            {[
              { name: 'Marcus Vance', role: 'Managing Director', bio: 'Over 25 years in structural general contracting and heavy civil works. Marcus supervises client relationships, corporate scaling, and commercial bidding checks.' },
              { name: 'Sarah Jenkins, P.E.', role: 'Lead Structural Engineer', bio: 'Sarah holds structural engineering credentials from leading universities. She manages all blueprint calculations, wind/seismic load stress testing, and BIM simulations.' },
              { name: 'David Reynolds', role: 'VP of Project Operations', bio: 'A veteran of field logistics, David directs daily site operations, crane staging schedules, supplier material checks, and OSHA safety verification.' }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-panel"
              >
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{member.name}</h3>
                <div style={{ color: 'var(--primary-accent)', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '1.25rem' }}>
                  {member.role}
                </div>
                <p className="text-light" style={{ fontSize: '0.9rem' }}>{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// ----------------------------------------------------
// Services Page Component
// ----------------------------------------------------
const Services = () => {
  return (
    <PageWrapper>
      <title>Our Services | BuildCorp Construction</title>
      <meta name="description" content="Explore BuildCorp's construction services, including commercial general contracting, design-build, civil site preparation, seismic retrofits, and LEED green infrastructure." />

      <BlueprintBanner 
        title="Expert Services" 
        subtitle="From groundbreaking to final inspections, BuildCorp coordinates all core services to deliver fully certified commercial and civil developments." 
        drawType="services" 
      />

      <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
        <div className="container">

          <div className="grid grid-3">
            {[
              { 
                title: 'General Contracting', 
                icon: <FaHardHat />, 
                desc: 'Comprehensive coordination of sub-contractors, structural framing, concrete foundation works, and active site management.',
                items: ['Steel logistics: A572 Grade 50 structural steel beams', 'Concrete foundation: 4000 PSI compressive stress tests', 'Permits: Local zoning compliance & environmental filings', 'Site safety: Daily EMR/OSHA safety briefings & logs']
              },
              { 
                title: 'Design-Build Integration', 
                icon: <FaDraftingCompass />, 
                desc: 'A unified delivery system combining custom architectural blueprints directly with our structural engineering team.',
                items: ['Planning: 3D BIM coordination to check utility conflicts', 'CAD modeling: Wind speed load resistance up to 140 MPH', 'Materials: Selection of low-carbon concrete mix aggregates', 'Scheduling: Integrated task timeline simulations']
              },
              { 
                title: 'Site Preparation', 
                icon: <FaTractor />, 
                desc: 'Clearing, excavation, and grading to prepare your land for successful commercial or residential development.',
                items: ['Excavation: Deep grading with laser level diagnostics', 'Soil stabilization: Geotextile grids & compaction tests', 'Utility lines: Trenching for stormwater drainage routing', 'Erosion controls: Silt barrier layouts & grading checks']
              },
              { 
                title: 'Custom Renovations', 
                icon: <FaPaintRoller />, 
                desc: 'Breathing new life into existing commercial structures with core additions, modifications, and structural refits.',
                items: ['Retrofits: Structural seismic shear wall reinforcements', 'Envelopes: Thermal insulated curtain walls (R-30 rating)', 'HVAC upgrades: Energy-efficient mechanical duct refitting', 'Masonry updates: Historic brick facade restoration']
              },
              { 
                title: 'Project Management', 
                icon: <FaClipboardList />, 
                desc: 'Rigorous timeline and cost administration utilizing modern project tracking platforms to minimize errors.',
                items: ['Logistics: Cloud-based material tracking databases', 'Cost tracking: Fixed-price contract bidding to limit overrides', 'Verification: Sub-contractor liability insurance checks', 'Risk audit: Weekly schedule progress audits']
              },
              { 
                title: 'Green Infrastructure', 
                icon: <FaGlobe />, 
                desc: 'Guiding developers to construct energy-efficient buildings aligned with global LEED sustainability criteria.',
                items: ['Certification: LEED AP consultancy to secure energy credits', 'Energy grids: Photovoltaic solar array mounting layouts', 'Sourcing: Recycled structural steel & certified timber', 'Water loops: Permeable pavement blocks & greywater filters']
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-panel"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div style={{ color: 'var(--primary-accent)', fontSize: '2rem' }}>{service.icon}</div>
                    <h3 style={{ fontSize: '1.25rem' }}>{service.title}</h3>
                  </div>
                  <p className="text-light mb-3" style={{ fontSize: '0.9rem' }}>{service.desc}</p>
                  
                  {/* Detailed list sub-items */}
                  <ul style={{ listStyle: 'none', paddingLeft: 0, borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', marginTop: '1rem' }}>
                    {service.items.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        <FaCheckCircle style={{ color: 'var(--primary-accent)', fontSize: '0.75rem', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// ----------------------------------------------------
// Projects Page Component (Filterable Case Studies)
// ----------------------------------------------------
const Projects = () => {
  const [filter, setFilter] = useState('All');

  const projectList = [
    { 
      title: 'Skyline Office Tower', 
      cat: 'Commercial', 
      img: 'https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Constructing a 15-story complex in an active downtown core with a highly restricted workspace footprint.',
      solution: 'Used off-site fabrication staging yards and scheduled just-in-time steel deliveries timed to the hour.',
      result: 'Completed 3 weeks early with a perfect safety rating, earning LEED Gold certification.',
      loc: 'Construct City, ST',
      sqft: '180,000 sq ft',
      lead: 'Sarah Jenkins, P.E.',
      duration: '18 Months',
      system: 'A572 Grade 50 Steel & Shear Core'
    },
    { 
      title: 'Oakridge Residential', 
      cat: 'Land Development', 
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Steep hillside grading requiring stable retaining structures and deep soil stabilization grids.',
      solution: 'Designed and installed a custom retention wall system paired with high-volume sub-soil drainage channels.',
      result: 'Stabilized soil profiles for 45 building pads, avoiding erosion risks during rainy seasons.',
      loc: 'Oakridge Hills, ST',
      sqft: '45 building pads',
      lead: 'David Reynolds',
      duration: '9 Months',
      system: 'Geotextile stabilization & grading'
    },
    { 
      title: 'Downtown Metro Hub', 
      cat: 'Project Management', 
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Merging modern high-capacity subway terminals while preserving a historic 120-year-old brick facade.',
      solution: 'Installed structural bracing scaffolding to support facade walls while rebuilding the core framework.',
      result: 'Successfully delivered the civil hub with zero structural cracks on the historic facade.',
      loc: 'Metro Central, ST',
      sqft: '85,000 sq ft',
      lead: 'Marcus Vance',
      duration: '22 Months',
      system: 'Facade underpinning & bracing'
    },
    { 
      title: 'Riverside Plaza', 
      cat: 'Commercial', 
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Water table infiltration due to the close proximity to active river borders.',
      solution: 'Engineered a deep-site bentonite slurry wall block system and concrete structural floor seals.',
      result: 'Provided a completely dry, fully sealed 2-level underground commercial vehicle vault.',
      loc: 'Riverside District, ST',
      sqft: '120,000 sq ft',
      lead: 'Sarah Jenkins, P.E.',
      duration: '14 Months',
      system: 'Bentonite slurry wall & floor seal'
    },
    { 
      title: 'Vertex Logistics Center', 
      cat: 'Commercial', 
      img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Large span roof architecture with zero inner support column requirements.',
      solution: 'Utilized long-span pre-stressed steel trusses hoisted by specialized dual cranes.',
      result: 'Delivered 250,000 sq ft of contiguous, unobstructed interior inventory floor space.',
      loc: 'West Highway Zone, ST',
      sqft: '250,000 sq ft',
      lead: 'David Reynolds',
      duration: '11 Months',
      system: 'Long-span pre-stressed trusses'
    },
    { 
      title: 'Eco-Friendly Estates', 
      cat: 'Land Development', 
      img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      challenge: 'Transforming industrial land requiring full soil purification and layout optimizations.',
      solution: 'Conducted targeted biological soil remediation checks and organized advanced water recycling grids.',
      result: 'Transformed raw land into a certified, fully green residential community zone.',
      loc: 'North Valley, ST',
      sqft: '30 green home pads',
      lead: 'Marcus Vance',
      duration: '12 Months',
      system: 'Bioremediation & graywater loop'
    }
  ];

  const categories = ['All', 'Commercial', 'Land Development', 'Project Management'];

  const filteredProjects = filter === 'All' 
    ? projectList 
    : projectList.filter(p => p.cat === filter);

  return (
    <PageWrapper>
      <title>Featured Projects | BuildCorp Construction</title>
      <meta name="description" content="Explore BuildCorp's commercial building, project management, and land development case studies with detailed technical structural specifications tables." />

      <BlueprintBanner 
        title="Featured Case Studies" 
        subtitle="An in-depth look at our structural challenges, solutions, and completed results." 
        drawType="projects" 
      />

      <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
        <div className="container">

          {/* Filter Tab bar */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setFilter(cat)}
                className="btn btn-secondary"
                style={{
                  padding: '8px 20px',
                  fontSize: '0.85rem',
                  backgroundColor: filter === cat ? 'var(--primary-accent)' : 'transparent',
                  color: filter === cat ? '#fff' : 'var(--text-primary)',
                  borderColor: filter === cat ? 'var(--primary-accent)' : 'rgba(15, 23, 42, 0.15)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Portfolio grid with detailed text */}
          <motion.div layout className="grid grid-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.title}
                  className="glass-panel"
                  style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div style={{ overflow: 'hidden', height: '200px' }}>
                      <motion.img 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        src={project.img} 
                        alt={`${project.title} - BuildCorp ${project.cat}`} 
                        loading="lazy" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    </div>
                    <div style={{ padding: '1.5rem 1.5rem 0' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--primary-accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{project.cat}</span>
                      <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', marginTop: '4px' }}>{project.title}</h3>
                      
                      {/* Challenge, Solution, Result layout */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.825rem' }}>
                        <div>
                          <strong style={{ color: 'var(--text-primary)' }}>CHALLENGE: </strong>
                          <span className="text-light">{project.challenge}</span>
                        </div>
                        <div>
                          <strong style={{ color: 'var(--text-primary)' }}>SOLUTION: </strong>
                          <span className="text-light">{project.solution}</span>
                        </div>
                      </div>

                      {/* Technical specifications grid table */}
                      <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--border-glass)', paddingTop: '0.75rem', pb: '0.5rem', fontSize: '0.75rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1rem' }}>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Location:</strong> <span className="text-light">{project.loc}</span></div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Area:</strong> <span className="text-light">{project.sqft}</span></div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Lead:</strong> <span className="text-light">{project.lead}</span></div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Duration:</strong> <span className="text-light">{project.duration}</span></div>
                        <div style={{ gridColumn: 'span 2' }}><strong style={{ color: 'var(--text-primary)' }}>System:</strong> <span className="text-light" style={{ color: 'var(--primary-accent)', fontWeight: '500' }}>{project.system}</span></div>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ padding: '0 1.5rem 1.5rem', marginTop: '1rem' }}>
                    <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '0.75rem', fontSize: '0.825rem' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>RESULT: </strong>
                      <span className="text-light" style={{ color: 'var(--secondary-accent)', fontWeight: '500' }}>{project.result}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

// ----------------------------------------------------
// Contact Page Component
// ----------------------------------------------------
const Contact = () => {
  return (
    <PageWrapper>
      <title>Contact Us | BuildCorp Construction</title>
      <meta name="description" content="Get in touch with BuildCorp Construction. Contact our offices in Construct City for bids, consultations, subcontractor pre-qualification, and career listings." />

      <BlueprintBanner 
        title="Partner With Us" 
        subtitle="Ready to break ground? Send us a message or contact our administration desk to request a project estimate." 
        drawType="contact" 
      />

      <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
        <div className="container">

          <div className="grid grid-2" style={{ gap: '4rem' }}>
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-3" style={{ fontSize: '2rem' }}>Office Location & Support</h2>
              <p className="text-light mb-4">
                We are actively looking for commercial, design-build, and site engineering partners. Let’s construct the future together.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(217,119,6,0.05)', color: 'var(--primary-accent)', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <FaPhone />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TELEPHONE</h4>
                    <p style={{ fontWeight: '600' }}>(555) 123-4567</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(217,119,6,0.05)', color: 'var(--primary-accent)', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>EMAIL DESK</h4>
                    <p style={{ fontWeight: '600' }}>info@buildcorp-construction.example.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(217,119,6,0.05)', color: 'var(--primary-accent)', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>HEAD OFFICE</h4>
                    <p style={{ fontWeight: '600' }}>123 Builder Way, Construct City, ST 12345</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(217,119,6,0.05)', color: 'var(--primary-accent)', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <FaClock />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>OPERATING HOURS</h4>
                    <p style={{ fontWeight: '600' }}>Monday - Friday, 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Premium Glassmorphic Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-panel"
            >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>Your Name</label>
                  <input type="text" id="name" placeholder="John Doe" className="input-glass" />
                </div>
                <div>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>Email Address</label>
                  <input type="email" id="email" placeholder="john@example.com" className="input-glass" />
                </div>
                <div>
                  <label htmlFor="msg" style={{ display: 'block', marginBottom: '0.5rem' }}>Message / Quote Detail</label>
                  <textarea id="msg" rows="5" placeholder="How can we help your organization?" className="input-glass" style={{ resize: 'vertical' }}></textarea>
                </div>
                <button type="button" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Send Inquiry</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subcontractor Pre-qualification & Careers */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)', paddingTop: '60px' }}>
        <div className="container">
          <h2 className="text-center mb-6" style={{ fontSize: '2.2rem' }}>Subcontractor Pre-qualification & Opportunities</h2>
          <div className="grid grid-2" style={{ gap: '2.5rem', marginTop: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--primary-accent)' }}>Bidding & Subcontractor Criteria</h3>
              <p className="text-light mb-3" style={{ fontSize: '0.9rem' }}>
                We actively expand our network of skilled framing, mechanical, concrete, and electrical trade subcontractors. To qualify for active bid listings, all operators must submit pre-qualification logs.
              </p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                {[
                  'OSHA-10 safety certification for all field tradesmen.',
                  'Minimum general liability insurance coverage of $2,000,000.',
                  'Proven references of 3 commercial or civil builds completed.',
                  'Submission of historical experience modification rate (EMR) indices.'
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <FaCheckCircle style={{ color: 'var(--primary-accent)', fontSize: '0.75rem', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--primary-accent)' }}>Join Our Field Team</h3>
              <p className="text-light mb-3" style={{ fontSize: '0.9rem' }}>
                BuildCorp is always looking for licensed civil designers, site superintendents, estimators, and heavy equipment mechanics. We offer competitive salaries, health coverage, and active career advancement logs.
              </p>
              <p className="text-light" style={{ fontSize: '0.9rem' }}>
                Send your resume, professional PE licensing credentials (if applicable), and active OSHA cert logs to <strong style={{ color: 'var(--text-primary)' }}>careers@buildcorp-construction.example.com</strong> to schedule an initial interview.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// ----------------------------------------------------
// FAQ Component (Expanded)
// ----------------------------------------------------
const FAQ = () => (
  <PageWrapper>
    <title>Frequently Asked Questions | BuildCorp Construction</title>
    <meta name="description" content="Find answers to common questions about BuildCorp's commercial contracting, land development, and project management processes." />
    
    <BlueprintBanner 
      title="Frequently Asked Questions" 
      subtitle="Have questions about pricing, safety audits, or design integrations? Find our detailed explanations below." 
      drawType="generic" 
    />

    <section className="section-padding" style={{ backgroundColor: 'var(--bg-light-50)', paddingTop: '60px' }}>
      <div className="container" style={{ maxWidth: '850px' }}>

        <div style={{ marginTop: '2.5rem' }}>
          {[
            { q: 'What sectors of construction does BuildCorp cover?', a: 'BuildCorp specializes in mid-to-high rise commercial offices, retail plazas, industrial distribution logistics centers, and large-scale residential subdivisions.' },
            { q: 'How do you handle site safety and OSHA guidelines?', a: 'Every BuildCorp project features a full-time, OSHA-30 certified supervisor. We implement weekly safety sweeps, strict site access protocols, and mandate daily task briefings.' },
            { q: 'Are your designs environmentally sustainable?', a: 'Yes! We coordinate with certified LEED AP inspectors to specify high-efficiency thermal insulation, bio-remediated land planning, and recycled concrete aggregates.' },
            { q: 'How do you ensure projects stay within the proposed budget?', a: 'We utilize state-of-the-art BIM scheduling and estimation software. By mapping blueprints inside a digital database first, we check for layout overrides and eliminate costly change orders.' },
            { q: 'Do you work alongside third-party architectural partners?', a: 'Absolutely. While we offer a full Design-Build integration model, we regularly coordinate as General Contractors executing blueprints developed by our clients\' custom architecture firms.' },
            { q: 'What structural warranties do you offer post-handover?', a: 'BuildCorp delivers a standard 12-month absolute warranty on all mechanical, electrical, and finish systems. We also offer extended structural guarantees depending on the building specifications.' }
          ].map((faq, i) => (
            <motion.details 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  </PageWrapper>
);

// ----------------------------------------------------
// Privacy Policy Component
// ----------------------------------------------------
const Privacy = () => (
  <PageWrapper>
    <title>Privacy Policy | BuildCorp Construction</title>
    <meta name="description" content="Read BuildCorp's privacy policy to understand how we protect and manage your personal details and contact submissions." />
    <BlueprintBanner 
      title="Privacy Policy" 
      subtitle="Read BuildCorp's privacy policy to understand how we protect and manage your personal details and contact submissions." 
      drawType="generic" 
    />

    <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        <div className="glass-panel" style={{ marginTop: '2rem' }}>
          <h3 className="mb-2">Data Protection Protocols</h3>
          <p className="text-light mb-4">We protect user submissions with server-level SSL encryptions. BuildCorp Construction never sells, rents, or leases contact details to third-party marketing brokers or advertisement databases.</p>
          <h3 className="mb-2">Purging Information</h3>
          <p className="text-light">If you wish to remove your submitted name and project particulars from our database, contact us via email, and our server administrators will address your concern immediately.</p>
        </div>
      </div>
    </section>
  </PageWrapper>
);

// ----------------------------------------------------
// Terms and Conditions Component
// ----------------------------------------------------
const Terms = () => (
  <PageWrapper>
    <title>Terms & Conditions | BuildCorp Construction</title>
    <meta name="description" content="View the terms and conditions for utilizing BuildCorp's construction and development website." />
    <BlueprintBanner 
      title="Terms & Conditions" 
      subtitle="View the terms and conditions for utilizing BuildCorp's construction and development website." 
      drawType="generic" 
    />

    <section className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '60px' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        <div className="glass-panel" style={{ marginTop: '2rem' }}>
          <h3 className="mb-2">Acceptance of Terms</h3>
          <p className="text-light mb-4">By reviewing this website, you confirm your acceptance of all terms of service and agree to coordinate communications with BuildCorp administrators fairly.</p>
          <h3 className="mb-2">Intellectual Properties</h3>
          <p className="text-light">All construction photography, project specifications, and dynamic graphics displayed are the property of BuildCorp and cannot be copied without permission.</p>
        </div>
      </div>
    </section>
  </PageWrapper>
);

// ----------------------------------------------------
// Custom JCB Backhoe Loader Logo SVG (Recognizable construction vehicle)
// ----------------------------------------------------
const JcbLogo = ({ color = "currentColor", size = 28 }) => (
  <svg 
    width={size * 1.3} 
    height={size} 
    viewBox="0 0 32 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    {/* Chassis / Body link */}
    <path d="M11 17h10" />
    
    {/* Cabin (proportional) */}
    <path d="M11 13V7h5.5l1.5 2.5V13H11z" />
    <path d="M13 7v6" strokeWidth="1" />
    
    {/* Big Rear Wheel */}
    <circle cx="11" cy="17" r="3.2" strokeWidth="2.2" />
    <circle cx="11" cy="17" r="0.8" fill={color} />
    
    {/* Small Front Wheel */}
    <circle cx="21" cy="18.2" r="2" strokeWidth="1.8" />
    <circle cx="21" cy="18.2" r="0.5" fill={color} />

    {/* Front Loader Arm & Shovel (Left side scoop) */}
    <path d="M15 13L6 17" />
    <path d="M12 14L5 18" strokeWidth="1.5" />
    <path d="M5 16l-3.5 4h6.5z" fill={color} stroke="none" />

    {/* Backhoe Crane Arm & Excavator Bucket (Right side) */}
    <path d="M14 11.5l5.5-6.5" strokeWidth="2.2" />
    <path d="M19.5 5l4.5 6.5" strokeWidth="1.8" />
    <path d="M15.5 9.5l3.5-4" strokeWidth="1" opacity="0.75" />
    <path d="M24 11.5l2 2-1.2 1.2-2-2z" fill={color} stroke="none" />
  </svg>
);

// ----------------------------------------------------
// Navbar Component
// ----------------------------------------------------
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo" style={{ gap: '0.4rem' }}>
          <JcbLogo color="var(--primary-accent)" /> Build<span>Corp</span>
        </Link>
        <div className={`nav-links ${isOpen ? 'active-mobile' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/services" className={isActive('/services') ? 'active' : ''} onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/projects" className={isActive('/projects') ? 'active' : ''} onClick={() => setIsOpen(false)}>Projects</Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
        <div 
          className="mobile-toggle" 
          style={{ display: 'none', cursor: 'pointer', fontSize: '1.5rem', color: 'var(--text-primary)' }} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

// ----------------------------------------------------
// Footer Component
// ----------------------------------------------------
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <JcbLogo color="var(--primary-accent)" /> BuildCorp
          </h4>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Your trusted partner in building the future and developing communities with excellence and integrity.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links" style={{ listStyle: 'none' }}>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul className="footer-links" style={{ listStyle: 'none' }}>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} BuildCorp. All rights reserved.
      </div>
    </div>
  </footer>
);

// ----------------------------------------------------
// Main App Component with Route Transitions
// ----------------------------------------------------
function AppContent() {
  const location = useLocation();

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
      infinite: false,
    });

    // Wire Lenis scroll position into GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Tick Lenis inside GSAP's RAF loop for perfect sync
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Destroy on unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      <GlobalBlueprintCanvas />
      <Navbar />
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
