import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShieldIcon from "../assets/shield.png";
import { useNavigate } from "react-router-dom";
import Spline from "@splinetool/react-spline";


gsap.registerPlugin(ScrollTrigger);

const glowingCircles = [
  { top: "80%", left: "10%", size: 200, color: "rgba(255, 0, 122, 0.5)" },
  { top: "90%", left: "50%", size: 250, color: "rgba(0, 200, 255, 0.5)" },
  { top: "100%", left: "80%", size: 220, color: "rgba(153, 102, 255, 0.5)" },
];

const features = [
  {
    title: "Trade desk",
    desc: "Invest in crypto anytime, anywhere with our safe, secure, and easy to use online platform",
    button: "Get started",
  },
  {
    title: "Coinflip ATMs",
    desc: "We have thousands of ATMs located across the U.S. where you can easily convert cash to crypto",
    button: "Find an ATM",
  },
  {
    title: "Wallet",
    desc: "Store your growing investments in our non-custodial wallet that gives you access to a full suite of DeFi services in one place",
    button: "Download the App",
  },
];

const Hero = () => {
  const navigate = useNavigate();
  const handlesignIn = () => {
    navigate("/register");
  };

  const circleRefs = useRef([]);
  const modelRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    circleRefs.current.forEach((el) => {
      if (el) {
        gsap.fromTo(
          el,
          { y: 0 },
          {
            y: -300,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
            ease: "none",
          }
        );
      }
    });

    // Scroll animation for the robot (moves diagonally)
    if (modelRef.current) {
      gsap.fromTo(modelRef.current, {
        x: -100,
        y: 0,
        scale:0.9},
         {
          x:100,
          y:100,
          scale:1,
          scrollTrigger:{
          trigger: modelRef.current,
          start: "top center",
          end: "bottom bottom",
          scrub: true,
          markers: false,
        },
        ease: "none",
      });
    }

    // Fade-in animation for text
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <div className="relative w-full bg-gray-950 overflow-hidden text-white">
      {/* Glowing Circles */}
      {glowingCircles.map((circle, i) => (
        <div
          key={i}
          ref={(el) => (circleRefs.current[i] = el)}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${circle.size}px`,
            height: `${circle.size}px`,
            top: circle.top,
            left: circle.left,
            background: `radial-gradient(circle, ${circle.color} 0%, transparent 70%)`,
            opacity: 1,
            zIndex: 0,
            filter: "blur(80px)",
          }}
        />
      ))}

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-screen text-center md:text-left px-6 pt-24 pb-16 max-w-7xl mx-auto gap-12">
        {/* Left - Spline Model */}
        <div
          ref={modelRef}
          className="w-full md:w-1/2 h-[400px] md:h-[500px] flex justify-center items-center"
        >
          <Spline scene="https://prod.spline.design/5cdyVEWNV6S8bom5/scene.splinecode" />
        </div>
       

        {/* Right - Hero Text */}
        <div ref={textRef} className="w-full md:w-1/2 opacity-0">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
            Track Your Coin, <br /> Grow Your Wealth.
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-md text-gray-300">
            Buy, sell, and grow your crypto with Bitfolio – the platform built
            for every trader at every level.
          </p>
          <button
            onClick={handlesignIn}
            className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-full text-lg shadow-lg transition-all duration-300"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="relative z-10 flex flex-col md:flex-row justify-center items-center gap-8 px-6 max-w-6xl mx-auto pb-24">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-center max-w-sm w-full shadow-xl"
          >
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300 text-sm mb-4">{feature.desc}</p>
            <button className="text-sm font-medium text-purple-400 hover:underline">
              {feature.button} →
            </button>
          </div>
        ))}
      </section>

      {/* Shield Info Section */}
      <section className="relative z-10 flex flex-col md:flex-row items-center justify-center px-6 max-w-6xl mx-auto pb-24">
        <div className="w-80 h-80 flex-shrink-0 mb-8 md:mb-0 md:mr-12">
          <img
            src={ShieldIcon}
            alt="Shield Icon"
            className="w-[400px] h-[300px] object-contain"
          />
        </div>
        <div className="text-white max-w-xl text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            24/7 access to full <br /> service customer support
          </h2>
          <p className="text-gray-300 mb-6">
            We invest more resources than any other platform in making sure
            great support from real people is a click away, whenever you need
            it.
          </p>
          <button className="px-6 py-3 bg-white text-black rounded-full text-sm font-medium shadow hover:bg-gray-100 transition-all">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

export default Hero;
