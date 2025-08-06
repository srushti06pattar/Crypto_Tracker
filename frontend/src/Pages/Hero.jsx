import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShieldIcon from "../assets/shield.png";
import { useNavigate } from "react-router-dom";
import Spline from "@splinetool/react-spline";
import {
  FaChartLine,
  FaBitcoin,
  FaWallet,
  FaStar,
  FaUsers,
  FaLock,
} from "react-icons/fa";
import {motion} from "framer-motion";
import RollingGallery from "./RollingGallery";

gsap.registerPlugin(ScrollTrigger);

const glowingCircles = [
  { top: "80%", left: "10%", size: 200, color: "rgba(255, 0, 122, 0.5)" },
  { top: "90%", left: "50%", size: 250, color: "rgba(0, 200, 255, 0.5)" },
  { top: "100%", left: "80%", size: 220, color: "rgba(153, 102, 255, 0.5)" },
];

const features = [
  {
    icon: <FaChartLine className="text-pink-400 text-4xl" />,
    title: "Trade Desk",
    desc: "Invest in crypto anytime, anywhere with our safe, secure, and easy to use online platform",
    button: "Get started",
  },
  {
    icon: <FaBitcoin className="text-yellow-400 text-4xl" />,
    title: "Coinflip ATMs",
    desc: "We have thousands of ATMs located across the U.S. where you can easily convert cash to crypto",
    button: "Find an ATM",
  },
  {
    icon: <FaWallet className="text-green-400 text-4xl" />,
    title: "Wallet",
    desc: "Store your growing investments in our non-custodial wallet that gives you access to DeFi services in one place",
    button: "Download App",
  },
];

const whyChooseUs = [
  { icon: <FaStar />, text: "Top Rated Crypto Platform" },
  { icon: <FaUsers />, text: "Over 2M+ Active Users" },
  { icon: <FaLock />, text: "Bank-Level Security" },
];

// Stats Data
const stats = [
  { label: "Active Users", value: 2000000 },
  { label: "Transactions", value: 15000000 },
  { label: "Supported Coins", value: 120 },
];

// Testimonials
const testimonials = [
  {
    name: "Alex Johnson",
    role: "Crypto Investor",
    review:
      "Bitfolio made it so easy to track my coins and grow my portfolio. The UI is beautiful and intuitive!",
  },
  {
    name: "Priya Sharma",
    role: "Day Trader",
    review:
      "The live data and instant transactions are a game changer. Highly recommend for active traders.",
  },
  {
    name: "Michael Chen",
    role: "New to Crypto",
    review:
      "Even as a beginner, I found the platform super easy to use. Support is excellent!",
  },
];
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
  }),
};

const Hero = () => {
  const navigate = useNavigate();
  const handlesignIn = () => {
    navigate("/register");
  };

  const circleRefs = useRef([]);
  const modelRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useLayoutEffect(() => {
    // Glowing circle animation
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

    // Model animation
    if (modelRef.current) {
      gsap.fromTo(
        modelRef.current,
        { x: -100, y: 0, scale: 0.9 },
        {
          x: 100,
          y: 100,
          scale: 1,
          scrollTrigger: {
            trigger: modelRef.current,
            start: "top center",
            end: "bottom bottom",
            scrub: true,
          },
          ease: "none",
        }
      );
    }

    // Text fade-in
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

    // Stats Counter Animation
    if (statsRef.current) {
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: "top 80%",
        onEnter: () => {
          stats.forEach((stat, i) => {
            let start = 0;
            const interval = setInterval(() => {
              start += Math.ceil(stat.value / 100);
              if (start >= stat.value) {
                start = stat.value;
                clearInterval(interval);
              }
              setCounts((prev) => {
                const updated = [...prev];
                updated[i] = start;
                return updated;
              });
            }, 20);
          });
        },
      });
    }
  }, []);

  // Testimonial Auto Change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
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
      <section className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-screen text-center md:text-left px-6 pt-5 pb-16 max-w-7xl mx-auto gap-12">
        <div
          ref={modelRef}
          className="w-full md:w-1/2 h-[400px] md:h-[500px] flex justify-center items-center"
        >
          <Spline scene="https://prod.spline.design/5cdyVEWNV6S8bom5/scene.splinecode" />
        </div>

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
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto pb-24">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white/10 hover:bg-white/20 transition-all border border-white/20 p-6 rounded-2xl text-center shadow-xl transform hover:-translate-y-2 duration-300"
          >
            <div className="mb-4 flex justify-center">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300 text-sm mb-4">{feature.desc}</p>
            <button className="text-sm font-medium text-purple-400 hover:underline">
              {feature.button} →
            </button>
          </div>
        ))}
      </section>

      {/* Stats Counter */}
      <section
        ref={statsRef}
        className="relative z-10 bg-gradient-to-r from-purple-800/20 to-pink-800/20 py-16"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center gap-8">
          {stats.map((stat, i) => (
            <div key={i}>
              <h3 className="text-4xl font-bold text-purple-400">
                {counts[i].toLocaleString()}
              </h3>
              <p className="text-gray-300 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Carousel */}
      <section className="relative z-10 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">What Our Users Say</h2>
        <div className="bg-white/10 border border-white/20 p-8 rounded-xl transition-all duration-500">
          <p className="text-lg text-gray-300 italic mb-4">
            “{testimonials[currentTestimonial].review}”
          </p>
          <h4 className="font-semibold">
            {testimonials[currentTestimonial].name}
          </h4>
          <span className="text-sm text-gray-400">
            {testimonials[currentTestimonial].role}
          </span>
        </div>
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
            {/* Portfolio Preview Section */}
      <section className="relative z-10 py-16 max-w-6xl mx-auto px-6">
  <h2 className="text-3xl font-bold text-center mb-12">Your Portfolio at a Glance</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      { label: "Total Value", value: "$12,450" },
      { label: "24h Change", value: "+5.2%", color: "text-green-400" },
      { label: "Coins Held", value: "7" },
    ].map((item, i) => (
      <motion.div
        key={i}
        className="bg-white/10 border border-white/20 p-6 rounded-xl text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={i}
      >
        <h3 className="text-purple-400 text-2xl font-bold mb-2">{item.label}</h3>
        <p className={`text-3xl font-extrabold ${item.color || ""}`}>{item.value}</p>
      </motion.div>
    ))}
  </div>
</section>

{/* Live Market Snapshot */}
<section className="relative z-10 py-16 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-8">Live Market Snapshot</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full border border-white/20 rounded-xl overflow-hidden">
        <thead className="bg-white/10">
          <tr>
            <th className="px-6 py-3 text-left">Coin</th>
            <th className="px-6 py-3 text-left">Price</th>
            <th className="px-6 py-3 text-left">24h %</th>
          </tr>
        </thead>
        <tbody>
          {[
            { coin: "Bitcoin (BTC)", price: "$29,850", change: "+1.5%", color: "text-green-400" },
            { coin: "Ethereum (ETH)", price: "$1,950", change: "-0.8%", color: "text-red-400" },
            { coin: "Cardano (ADA)", price: "$0.52", change: "+3.1%", color: "text-green-400" },
          ].map((row, i) => (
            <motion.tr
              key={i}
              className="border-t border-white/10 hover:bg-white/5"
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <td className="px-6 py-3">{row.coin}</td>
              <td className="px-6 py-3">{row.price}</td>
              <td className={`px-6 py-3 ${row.color}`}>{row.change}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>

{/* Quick Links */}
<section className="relative z-10 py-16 max-w-6xl mx-auto px-6">
  <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      { title: "Portfolio", desc: "Track and manage your holdings.", link: "/portfolio" },
      { title: "Dashboard", desc: "See live market data.", link: "/dashboard" },
      { title: "Watchlist", desc: "Keep an eye on your favorite coins.", link: "/watchlist" },
    ].map((item, i) => (
      <motion.div
        key={i}
        className="bg-white/10 border border-white/20 p-6 rounded-xl text-center hover:bg-white/20 transition-all cursor-pointer"
        whileHover={{ scale: 1.05, rotate: 1 }}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={i}
        onClick={() => navigate(item.link)}
      >
        <h3 className="text-xl font-bold text-purple-400">{item.title}</h3>
        <p className="text-gray-300 my-3">{item.desc}</p>
        <span className="text-sm text-pink-400 hover:underline">Go →</span>
      </motion.div>
    ))}
  </div>
</section>


<section className="relative z-10 py-16 max-w-7xl mx-auto px-6 text-center">
  <h2 className="text-3xl font-bold mb-8">Explore the Crypto World</h2>
  <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
    From Bitcoin to Ethereum and beyond — here’s a glimpse of the assets and tools powering your portfolio.
  </p>
  <RollingGallery autoplay={true} pauseOnHover={true} />
</section>


{/* Final Call to Action */}
<motion.section
  className="relative z-10 py-16 bg-gradient-to-r from-purple-700 via-pink-500 to-red-500 text-white text-center"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Thousands Growing Their Wealth</h2>
  <p className="max-w-2xl mx-auto mb-6">
    Start your crypto journey today with Bitfolio. Buy, sell, and manage your portfolio all in one place.
  </p>
  <motion.button
    whileHover={{ scale: 1.05 }}
    onClick={handlesignIn}
    className="px-8 py-3 bg-white text-black rounded-full text-lg shadow-lg hover:bg-gray-200 transition-all"
  >
    Get Started Now
  </motion.button>
</motion.section>
      
    </div>
  );
};

export default Hero;
