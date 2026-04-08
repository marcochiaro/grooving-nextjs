'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Image from 'next/image';

// Custom cursor
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      setIsHovering(e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button'));
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  
  return (
    <>
      <motion.div className="cursor-dot" animate={{ x: position.x - 4, y: position.y - 4, scale: isHovering ? 0 : 1 }} transition={{ type: "spring", stiffness: 500, damping: 28 }} />
      <motion.div className="cursor-ring" animate={{ x: position.x - 20, y: position.y - 20, scale: isHovering ? 2 : 1 }} transition={{ type: "spring", stiffness: 150, damping: 15 }} />
    </>
  );
};

// Animated text
const AnimatedText = ({ text, className, delay = 0 }) => (
  <motion.span className={className}>
    {text.split('').map((letter, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 50, rotateX: -90 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.5, delay: delay + i * 0.03, ease: [0.215, 0.61, 0.355, 1] }}
        style={{ display: 'inline-block', transformOrigin: 'bottom' }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </motion.span>
    ))}
  </motion.span>
);

// Magnetic button
const MagneticButton = ({ children, href, className }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setPosition({ x: (clientX - left - width / 2) * 0.3, y: (clientY - top - height / 2) * 0.3 });
  };
  
  return (
    <motion.a ref={ref} href={href} className={className} onMouseMove={handleMouse} onMouseLeave={() => setPosition({ x: 0, y: 0 })} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 15 }} target="_blank" rel="noopener noreferrer">
      {children}
    </motion.a>
  );
};

// Gallery item
const GalleryItem = ({ src, alt, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      className="gallery-item"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div className="gallery-item-inner" animate={{ scale: isHovered ? 1.05 : 1 }} transition={{ duration: 0.4 }}>
        <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
        <motion.div className="gallery-overlay" initial={{ opacity: 0 }} animate={{ opacity: isHovered ? 1 : 0 }}>
          <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }} transition={{ delay: 0.1 }}>Ver más</motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// Artist card
const ArtistCard = ({ name, role, bio, styles, image, instagram, isReversed }) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      className={`artist-card ${isReversed ? 'reversed' : ''}`}
      initial={{ opacity: 0, x: isReversed ? 100 : -100 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="artist-image-container">
        <motion.div className="artist-image-wrapper" animate={{ scale: isHovered ? 1.05 : 1 }} transition={{ duration: 0.6 }}>
          <Image src={image} alt={name} fill style={{ objectFit: 'cover' }} />
          <motion.div className="artist-image-overlay" animate={{ opacity: isHovered ? 0.3 : 0 }} />
        </motion.div>
        <motion.div className="artist-decoration" animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? 45 : 0 }} transition={{ duration: 0.6 }} />
      </div>
      
      <div className="artist-info">
        <motion.h3 animate={{ x: isHovered ? 10 : 0 }} transition={{ duration: 0.3 }}>{name}</motion.h3>
        <p className="artist-role">{role}</p>
        <p className="artist-bio">{bio}</p>
        <div className="artist-styles">
          {styles.map((style, i) => (
            <motion.span key={i} className="style-tag" initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 + i * 0.05 }}>{style}</motion.span>
          ))}
        </div>
        <motion.a href={instagram} className="artist-instagram" whileHover={{ x: 5 }} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          @{instagram.split('/').pop()}
        </motion.a>
      </div>
    </motion.div>
  );
};

// Floating particles
const FloatingParticles = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    setParticles([...Array(15)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 10 + 15
    })));
  }, []);
  
  return (
    <div className="particles">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, scale: p.scale }}
          animate={{ y: [0, -150, 0], x: [0, (Math.random() - 0.5) * 50, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
};

// Main page
export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  
  useEffect(() => { setTimeout(() => setIsLoaded(true), 300); }, []);
  
  const works = [
    { src: '/trabajo1.jpg', alt: 'Tatuaje mariposa' },
    { src: '/trabajo2.jpg', alt: 'Tatuaje Frida' },
    { src: '/trabajo3.jpg', alt: 'Tatuaje constelaciones' },
    { src: '/trabajo4.jpg', alt: 'Tatuaje peces koi' },
    { src: '/trabajo5.jpg', alt: 'Tatuaje flores' },
  ];
  
  const reviews = [
    { text: "Súper recomendables y pacientes, muchas gracias!", author: "Cliente verificado" },
    { text: "Excelente servicio y atención, muy profesional Griselda y gran calidad humana.", author: "Cliente verificado" },
    { text: "Me hice mi primer tatuaje y la verdad que me encantó, buenísima la atención.", author: "Cliente verificado" },
  ];

  return (
    <div className="app">
      <style jsx global>{`
        .cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background: var(--red);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
        }
        
        .cursor-ring {
          position: fixed;
          width: 40px;
          height: 40px;
          border: 1px solid var(--red);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          opacity: 0.5;
        }
        
        .particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--red);
          border-radius: 50%;
          opacity: 0.3;
        }
        
        .progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--red);
          transform-origin: 0%;
          z-index: 1000;
        }
        
        header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1.5rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          mix-blend-mode: difference;
        }
        
        .logo {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          overflow: hidden;
          position: relative;
        }
        
        nav {
          display: flex;
          gap: 3rem;
        }
        
        nav a {
          color: var(--cream);
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          position: relative;
          padding: 0.5rem 0;
        }
        
        nav a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: var(--red);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.4s cubic-bezier(0.215, 0.61, 0.355, 1);
        }
        
        nav a:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }
        
        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(ellipse 100% 80% at 50% 50%, rgba(230, 57, 70, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse 80% 60% at 80% 80%, rgba(233, 196, 106, 0.08) 0%, transparent 50%);
          z-index: 0;
        }
        
        .hero-content {
          position: relative;
          z-index: 1;
        }
        
        .hero-badge {
          display: inline-block;
          padding: 0.6rem 1.5rem;
          border: 1px solid var(--red);
          color: var(--red);
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }
        
        .hero h1 {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(4rem, 15vw, 12rem);
          line-height: 0.9;
          letter-spacing: 0.02em;
          margin-bottom: 0.5rem;
        }
        
        .hero h1 .line1 { display: block; color: var(--cream); }
        .hero h1 .line2 { display: block; color: var(--red); font-size: 0.5em; letter-spacing: 0.1em; }
        
        .hero-tagline {
          font-size: 1.1rem;
          color: var(--gray-light);
          margin-bottom: 0.5rem;
          font-weight: 300;
        }
        
        .hero-artists {
          font-size: 0.85rem;
          color: var(--gold);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 3rem;
        }
        
        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem 3rem;
          background: var(--red);
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          position: relative;
          overflow: hidden;
        }
        
        .hero-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        
        .hero-cta:hover::before { left: 100%; }
        
        .scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        
        .scroll-indicator span {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gray);
        }
        
        .scroll-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, var(--red), transparent);
        }
        
        section {
          padding: 8rem 3rem;
          position: relative;
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        
        .section-label {
          display: inline-block;
          color: var(--red);
          font-size: 0.75rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          position: relative;
        }
        
        .section-label::before, .section-label::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 30px;
          height: 1px;
          background: var(--red);
        }
        
        .section-label::before { right: 100%; margin-right: 1rem; }
        .section-label::after { left: 100%; margin-left: 1rem; }
        
        .section-title {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(2.5rem, 6vw, 4rem);
          letter-spacing: 0.05em;
        }
        
        .about { background: var(--dark); }
        
        .about-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        
        .about-quote {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 300;
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 2rem;
        }
        
        .about-quote strong { color: var(--red); font-weight: 500; }
        
        .about-text {
          color: var(--gray-light);
          font-size: 1.1rem;
          line-height: 1.8;
        }
        
        .artists-section { background: var(--black); }
        
        .artists-grid {
          display: flex;
          flex-direction: column;
          gap: 6rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .artist-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        
        .artist-card.reversed { direction: rtl; }
        .artist-card.reversed > * { direction: ltr; }
        
        .artist-image-container {
          position: relative;
          aspect-ratio: 3/4;
        }
        
        .artist-image-wrapper {
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: relative;
        }
        
        .artist-image-wrapper img {
          filter: grayscale(30%);
          transition: filter 0.6s;
        }
        
        .artist-card:hover .artist-image-wrapper img { filter: grayscale(0%); }
        
        .artist-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--red);
          mix-blend-mode: overlay;
        }
        
        .artist-decoration {
          position: absolute;
          top: -20px;
          right: -20px;
          width: 100px;
          height: 100px;
          border: 1px solid var(--red);
          opacity: 0.5;
        }
        
        .artist-info h3 {
          font-family: 'Bebas Neue', cursive;
          font-size: 2.5rem;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }
        
        .artist-role {
          color: var(--red);
          font-size: 0.8rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }
        
        .artist-bio {
          color: var(--gray-light);
          font-size: 0.95rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }
        
        .artist-styles {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        
        .style-tag {
          padding: 0.4rem 0.8rem;
          background: var(--darker);
          border: 1px solid #222;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        
        .artist-instagram {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gray-light);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s;
        }
        
        .artist-instagram:hover { color: var(--red); }
        
        .gallery-section {
          background: var(--dark);
          padding: 8rem 0;
        }
        
        .gallery-section .section-header { padding: 0 3rem; }
        
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.5rem;
        }
        
        .gallery-item {
          aspect-ratio: 1;
          overflow: hidden;
        }
        
        .gallery-item-inner {
          width: 100%;
          height: 100%;
          position: relative;
        }
        
        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(230, 57, 70, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        
        .reviews-section { background: var(--black); }
        
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .review-card {
          background: var(--dark);
          padding: 3rem;
          position: relative;
          border-left: 2px solid var(--red);
        }
        
        .review-card::before {
          content: '"';
          font-family: 'Bebas Neue', cursive;
          font-size: 6rem;
          color: var(--red);
          opacity: 0.2;
          position: absolute;
          top: 1rem;
          right: 2rem;
          line-height: 1;
        }
        
        .review-stars {
          color: var(--gold);
          font-size: 1rem;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
        }
        
        .review-text {
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-style: italic;
        }
        
        .review-author {
          color: var(--gray);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        
        .contact-section {
          background: var(--dark);
          text-align: center;
        }
        
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 3rem;
          max-width: 1000px;
          margin: 0 auto 4rem;
        }
        
        .contact-item h4 {
          color: var(--red);
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        
        .contact-item p, .contact-item a {
          color: var(--cream);
          font-size: 1rem;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .contact-item a:hover { color: var(--red); }
        
        .whatsapp-btn {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem 3rem;
          background: #25D366;
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          position: relative;
          overflow: hidden;
        }
        
        .whatsapp-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        
        .whatsapp-btn:hover::before { left: 100%; }
        
        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 3rem;
        }
        
        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          border: 1px solid #333;
          color: var(--gray);
          transition: all 0.3s;
        }
        
        .social-links a:hover {
          border-color: var(--red);
          color: var(--red);
          transform: translateY(-3px);
        }
        
        footer {
          background: var(--black);
          padding: 3rem;
          text-align: center;
          border-top: 1px solid #222;
        }
        
        footer p { color: var(--gray); font-size: 0.8rem; }
        
        @media (max-width: 1024px) {
          .artist-card, .artist-card.reversed {
            grid-template-columns: 1fr;
            direction: ltr;
          }
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
          .reviews-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: repeat(2, 1fr); }
        }
        
        @media (max-width: 768px) {
          header { padding: 1rem 1.5rem; }
          nav { display: none; }
          section { padding: 5rem 1.5rem; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
      
      <CustomCursor />
      <FloatingParticles />
      
      <motion.div className="progress-bar" style={{ scaleX: scrollYProgress }} />
      
      <header>
        <motion.div className="logo" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <Image src="/logo.jpg" alt="Grooving Tattoo" fill style={{ objectFit: 'cover' }} />
        </motion.div>
        <nav>
          {['Artistas', 'Trabajos', 'Contacto'].map((item, i) => (
            <motion.a key={item} href={`#${item.toLowerCase()}`} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}>{item}</motion.a>
          ))}
        </nav>
      </header>
      
      <motion.section className="hero" style={{ opacity: heroOpacity, scale: heroScale }}>
        <div className="hero-bg" />
        <div className="hero-content">
          <motion.span className="hero-badge" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>Caballito, Buenos Aires</motion.span>
          <h1>
            <AnimatedText text="GROOVING" className="line1" delay={0.8} />
            <AnimatedText text="TATTOO STUDIO" className="line2" delay={1.2} />
          </h1>
          <motion.p className="hero-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.8 }}>Arte en la piel desde hace más de 20 años</motion.p>
          <motion.p className="hero-artists" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 2 }}>Griselda Aranda & Gustavo Caligiuri</motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.2 }}>
            <MagneticButton href="https://wa.me/5491144040585?text=Hola!%20Quiero%20consultar%20por%20un%20turno" className="hero-cta">
              Pedí tu turno
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </MagneticButton>
          </motion.div>
        </div>
        <motion.div className="scroll-indicator" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
          <span>Scroll</span>
          <motion.div className="scroll-line" animate={{ scaleY: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </motion.div>
      </motion.section>
      
      <motion.section className="about" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="about-content">
          <span className="section-label">Nuestra Filosofía</span>
          <p className="about-quote">"Tatuarse no es solo una marca en la piel, es una <strong>forma de expresión profunda</strong>. En Grooving, te acompañamos en ese proceso con dedicación, arte y mucho amor."</p>
          <p className="about-text">Grooving Tattoo Studio nació con una idea clara: crear un espacio privado y personalizado, donde cada persona pueda vivir la experiencia de tatuarse con total libertad, comodidad y respeto.</p>
        </div>
      </motion.section>
      
      <section className="artists-section" id="artistas">
        <div className="section-header">
          <span className="section-label">Conocenos</span>
          <h2 className="section-title">Nuestros Artistas</h2>
        </div>
        <div className="artists-grid">
          <ArtistCard name="Griselda Aranda" role="Tatuadora & Body Piercer • +20 años" bio="Me especializo en tatuajes de línea fina, trazo delicado, estilo minimalista, geométrico y acuarela. Mi estilo está centrado en lo lineal y sutil." styles={['Línea fina', 'Minimalista', 'Acuarela', 'Geométrico', 'Mandalas']} image="/griselda.jpg" instagram="https://instagram.com/griseldatatuadora" isReversed={false} />
          <ArtistCard name="Gustavo Caligiuri" role="Tatuador • Especialista en piezas grandes" bio="Me especializo en piezas de gran formato: espaldas completas, mangas y proyectos ambiciosos. Trabajo estilos como Oriental, Black Work y Tradicional." styles={['Oriental', 'Black Work', 'Tradicional', 'Dot Work', 'Espaldas']} image="/gustavo.jpg" instagram="https://instagram.com/gustavo_tatuador" isReversed={true} />
        </div>
      </section>
      
      <section className="gallery-section" id="trabajos">
        <div className="section-header">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Nuestros Trabajos</h2>
        </div>
        <div className="gallery-grid">
          {works.map((work, i) => <GalleryItem key={i} src={work.src} alt={work.alt} index={i} />)}
        </div>
      </section>
      
      <motion.section className="reviews-section" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="section-header">
          <span className="section-label">Testimonios</span>
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((review, i) => (
            <motion.div key={i} className="review-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">{review.text}</p>
              <span className="review-author">— {review.author}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>
      
      <motion.section className="contact-section" id="contacto" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="section-header">
          <span className="section-label">Escribinos</span>
          <h2 className="section-title">Contacto</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-item"><h4>Dirección</h4><p>Del Barco Centenera 150<br/>Caballito, CABA</p></div>
          <div className="contact-item"><h4>WhatsApp</h4><p><a href="https://wa.me/5491144040585">11 4404-0585</a></p></div>
          <div className="contact-item"><h4>Email</h4><p><a href="mailto:Groovingtattoo@gmail.com">Groovingtattoo@gmail.com</a></p></div>
          <div className="contact-item"><h4>Turnos</h4><p>Con cita previa</p></div>
        </div>
        <MagneticButton href="https://wa.me/5491144040585?text=Hola!%20Quiero%20consultar%20por%20un%20turno" className="whatsapp-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Escribinos por WhatsApp
        </MagneticButton>
        <div className="social-links">
          {[
            { href: 'https://instagram.com/griseldatatuadora', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
            { href: 'https://youtube.com/@tintaviva21', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
            { href: 'https://tiktok.com/@griseldatatuadora', icon: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z' },
          ].map((social, i) => (
            <motion.a key={i} href={social.href} target="_blank" rel="noopener noreferrer" whileHover={{ y: -3 }}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d={social.icon} /></svg>
            </motion.a>
          ))}
        </div>
      </motion.section>
      
      <footer>
        <p>© 2024 Grooving Tattoo Studio. Caballito, Buenos Aires.</p>
        <p style={{ marginTop: '0.5rem' }}>Griselda Aranda & Gustavo Caligiuri</p>
      </footer>
    </div>
  );
}
