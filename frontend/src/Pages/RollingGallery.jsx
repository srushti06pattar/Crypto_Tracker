import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useAnimation,
  useTransform,
} from "framer-motion";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiLitecoin, SiDogecoin, SiTether, SiBinance } from "react-icons/si";

const ICONS = [
  <FaBitcoin className="text-yellow-400 text-8xl drop-shadow-[0_0_15px_rgba(255,204,0,0.7)]" />,
  <FaEthereum className="text-gray-300 text-8xl drop-shadow-[0_0_15px_rgba(192,192,192,0.7)]" />,
  <SiLitecoin className="text-blue-400 text-8xl drop-shadow-[0_0_15px_rgba(0,191,255,0.7)]" />,
  <SiDogecoin className="text-yellow-300 text-8xl drop-shadow-[0_0_15px_rgba(255,215,0,0.7)]" />,
  <SiTether className="text-green-400 text-8xl drop-shadow-[0_0_15px_rgba(0,255,128,0.7)]" />,
  <SiBinance className="text-yellow-500 text-8xl drop-shadow-[0_0_15px_rgba(255,204,0,0.7)]" />,
];

const RollingGallery = ({
  autoplay = true,
  pauseOnHover = true,
  images = [],
}) => {
  images = ICONS;

  const [isScreenSizeSm, setIsScreenSizeSm] = useState(window.innerWidth <= 640);

  useEffect(() => {
    const handleResize = () => setIsScreenSizeSm(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const faceCount = images.length;
  const faceWidth = 160;
  const radius = Math.round(faceWidth / (2 * Math.tan(Math.PI / faceCount)));

  const dragFactor = 0.05;
  const rotation = useMotionValue(0);
  const controls = useAnimation();

  const transform = useTransform(rotation, (val) => `rotate3d(0,1,0,${val}deg)`);

  const startInfiniteSpin = (startAngle) => {
    controls.start({
      rotateY: [startAngle, startAngle - 360],
      transition: {
        duration: 20,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  useEffect(() => {
    if (autoplay) {
      const currentAngle = rotation.get();
      startInfiniteSpin(currentAngle);
    } else {
      controls.stop();
    }
  }, [autoplay]);

  const handleUpdate = (latest) => {
    if (typeof latest.rotateY === "number") {
      rotation.set(latest.rotateY);
    }
  };

  const handleDrag = (_, info) => {
    controls.stop();
    rotation.set(rotation.get() + info.offset.x * dragFactor);
  };

  const handleDragEnd = (_, info) => {
    const finalAngle = rotation.get() + info.velocity.x * dragFactor;
    rotation.set(finalAngle);
    if (autoplay) {
      startInfiniteSpin(finalAngle);
    }
  };

  const handleMouseEnter = () => {
    if (autoplay && pauseOnHover) {
      controls.stop();
    }
  };
  const handleMouseLeave = () => {
    if (autoplay && pauseOnHover) {
      const currentAngle = rotation.get();
      startInfiniteSpin(currentAngle);
    }
  };

  return (
    <section className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 px-6 max-w-7xl mx-auto py-20">
      {/* Text Section */}
      <div className="md:w-1/3 text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-transparent bg-clip-text">
          Popular Crypto Coins
        </h2>
        <p className="text-gray-300 mb-6">
          Explore the most traded and trusted cryptocurrencies in the market.
          Our 3D rotating gallery showcases the top coins loved by millions of traders worldwide.
        </p>
        <ul className="text-gray-400 space-y-2">
          <li>⚡ Bitcoin – The original cryptocurrency</li>
          <li>⚡ Ethereum – Powering decentralized apps</li>
          <li>⚡ Litecoin – Fast, low-fee transactions</li>
          <li>⚡ Dogecoin – Community-driven meme coin</li>
          <li>⚡ Tether – Stablecoin for safe trading</li>
          <li>⚡ Binance Coin – For the Binance ecosystem</li>
        </ul>
      </div>

      {/* 3D Rotating Icons */}
      <div className="md:w-2/3 relative h-[500px] w-full overflow-hidden">
        {/* Gradient edges */}
        <div
          className="absolute top-0 left-0 h-full w-[48px] z-10"
          style={{
            background: "linear-gradient(to left, rgba(0,0,0,0) 0%, #060010 100%)",
          }}
        />
        <div
          className="absolute top-0 right-0 h-full w-[48px] z-10"
          style={{
            background: "linear-gradient(to right, rgba(0,0,0,0) 0%, #060010 100%)",
          }}
        />

        <div className="flex h-full items-center justify-center [perspective:1200px]">
          <motion.div
            drag="x"
            dragElastic={0}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            animate={controls}
            onUpdate={handleUpdate}
            style={{
              transform: transform,
              rotateY: rotation,
              transformStyle: "preserve-3d",
            }}
            className="flex min-h-[200px] cursor-grab items-center justify-center"
          >
            {images.map((icon, i) => (
              <motion.div
                key={i}
                className="absolute flex items-center justify-center rounded-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-gray-700 [backface-visibility:hidden]"
                style={{
                  width: `${faceWidth}px`,
                  height: `${faceWidth}px`,
                  transform: `rotateY(${(360 / faceCount) * i}deg) translateZ(${radius}px)`,
                }}
                whileHover={{ scale: 1.15, rotateY: 10 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                {icon}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RollingGallery;
