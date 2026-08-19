import { useState } from "react";
import { motion } from "framer-motion";
import { skill } from "../../services/information";
import "./Skills.css";

const CATEGORY_STYLES = {
  languages: { iconGlow: "bg-blue-500 dark:bg-blue-400", glow: "hover:shadow-blue-500/30 hover:border-blue-400/50", dot: "bg-blue-500/30 border-blue-400/50" },
  erp: { iconGlow: "bg-purple-500 dark:bg-purple-400", glow: "hover:shadow-purple-500/30 hover:border-purple-400/50", dot: "bg-purple-500/30 border-purple-400/50" },
  modules: { iconGlow: "bg-orange-500 dark:bg-orange-400", glow: "hover:shadow-orange-500/30 hover:border-orange-400/50", dot: "bg-orange-500/30 border-orange-400/50" },
  frontend: { iconGlow: "bg-cyan-500 dark:bg-cyan-400", glow: "hover:shadow-cyan-500/30 hover:border-cyan-400/50", dot: "bg-cyan-500/30 border-cyan-400/50" },
  database: { iconGlow: "bg-green-500 dark:bg-green-400", glow: "hover:shadow-green-500/30 hover:border-green-400/50", dot: "bg-green-500/30 border-green-400/50" },
  tools: { iconGlow: "bg-pink-500 dark:bg-pink-400", glow: "hover:shadow-pink-500/30 hover:border-pink-400/50", dot: "bg-pink-500/30 border-pink-400/50" },
  internals: { iconGlow: "bg-red-500 dark:bg-red-400", glow: "hover:shadow-red-500/30 hover:border-red-400/50", dot: "bg-red-500/30 border-red-400/50" },
  backend: { iconGlow: "bg-indigo-500 dark:bg-indigo-400", glow: "hover:shadow-indigo-500/30 hover:border-indigo-400/50", dot: "bg-indigo-500/30 border-indigo-400/50" },
  datascience: { iconGlow: "bg-teal-500 dark:bg-teal-400", glow: "hover:shadow-teal-500/30 hover:border-teal-400/50", dot: "bg-teal-500/30 border-teal-400/50" },
  ai: { iconGlow: "bg-violet-500 dark:bg-violet-400", glow: "hover:shadow-violet-500/30 hover:border-violet-400/50", dot: "bg-violet-500/30 border-violet-400/50" },
  devops: { iconGlow: "bg-amber-500 dark:bg-amber-400", glow: "hover:shadow-amber-500/30 hover:border-amber-400/50", dot: "bg-amber-500/30 border-amber-400/50" },
};

const ShatterText = ({ text, className }) => <span className={className}>{text}</span>;

// Deterministic starfield so re-renders don't reshuffle the twinkle pattern
const STAR_COUNT = 46;
const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
  top: (i * 37 + (i % 5) * 13) % 100,
  left: (i * 53 + (i % 7) * 11) % 100,
  size: 1 + (i % 3),
  duration: 2 + (i % 5) * 0.7,
  delay: (i % 8) * 0.3,
}));

const Starfield = ({ className = "" }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    {stars.map((star, i) => (
      <motion.span
        key={i}
        className="absolute rounded-full bg-white"
        style={{ top: `${star.top}%`, left: `${star.left}%`, width: star.size, height: star.size }}
        animate={{ opacity: [0.15, 0.9, 0.15] }}
        transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut", delay: star.delay }}
      />
    ))}
  </div>
);

const SkillIcon = ({ item, imgClassName, fallbackClassName }) => {
  if (item.icon) {
    return <img src={item.icon} alt={item.name} className={imgClassName} />;
  }
  return (
    <span className={fallbackClassName}>
      {item.name.trim().charAt(0).toUpperCase()}
    </span>
  );
};

const OrbitIcon = ({ item, radius, duration, delay = 0, categoryType }) => {
  const ring = CATEGORY_STYLES[categoryType]?.iconGlow || "bg-gray-400";
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 pointer-events-none"
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear", delay }}
    >
      {/* Static offset — plain div, so it doesn't fight Framer Motion's own transform management */}
      <div
        style={{ transform: `translateX(${radius}px)` }}
        className="absolute -top-6 -left-6 sm:-top-7 sm:-left-7"
      >
        {/* Counter-rotation to keep the icon upright as the orbit sweeps */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration, repeat: Infinity, ease: "linear", delay }}
        >
          <div className="relative">
            <div className={`absolute inset-0 rounded-full ${ring} blur-md opacity-60 scale-125`} />
            <div
              title={item.name}
              className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg"
            >
              <SkillIcon
                item={item}
                imgClassName="w-6 h-6 sm:w-7 sm:h-7 object-contain filter brightness-0 invert"
                fallbackClassName="text-sm sm:text-base font-bold text-white"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const OrbitSpeck = ({ radius, duration, delay = 0, colorClass }) => (
  <motion.div
    className="absolute top-1/2 left-1/2 pointer-events-none"
    animate={{ rotate: -360 }}
    transition={{ duration, repeat: Infinity, ease: "linear", delay }}
  >
    <div
      style={{ transform: `translateX(${radius}px)` }}
      className="absolute -top-1 -left-1"
    >
      <span className={`block w-2 h-2 rounded-full ${colorClass} shadow-[0_0_8px_2px_currentColor]`} />
    </div>
  </motion.div>
);

const SkillGlobe = ({ orbitItems }) => {
  const radius = 230;
  const duration = 26;
  const speckColors = ["bg-cyan-300", "bg-blue-300", "bg-emerald-300", "bg-purple-300"];

  return (
    <div className="relative flex items-center justify-center py-16 sm:py-24 overflow-hidden">
      <Starfield className="opacity-70" />

      {/* Earth sphere — big, static position, high-contrast texture */}
      <div
        className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full ring-2 ring-cyan-300/70"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #4ade80 0%, #0ea5e9 38%, #0b1e3a 75%, #05070f 100%)",
        }}
      >
        {/* Continent-like blobs, drifting with the rotation */}
        <motion.div
          className="absolute inset-0 rounded-full overflow-hidden opacity-90"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 35%, rgba(74,222,128,0.75) 0%, transparent 22%), radial-gradient(circle at 55% 20%, rgba(74,222,128,0.6) 0%, transparent 18%), radial-gradient(circle at 75% 60%, rgba(74,222,128,0.65) 0%, transparent 20%), radial-gradient(circle at 40% 75%, rgba(74,222,128,0.55) 0%, transparent 16%)",
            backgroundSize: "220% 220%",
          }}
          animate={{ backgroundPositionX: ["0%", "-220%"] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        {/* Moving cloud/texture bands to sell continuous rotation */}
        <motion.div
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(95deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 18px)",
          }}
          animate={{ backgroundPositionX: ["0px", "400px"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        {/* Shading for a spherical, lit look */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow:
              "inset -32px -32px 72px rgba(0,0,0,0.6), inset 18px 18px 40px rgba(255,255,255,0.18)",
          }}
        />
      </div>

      {/* Tilted 3D orbit stage carrying the satellite skill icons */}
      <div
        className="absolute top-1/2 left-1/2"
        style={{
          perspective: "900px",
          width: radius * 2 + 100,
          height: radius * 2 + 100,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            transform: "rotateX(60deg)",
            border: "1px solid transparent",
            backgroundImage:
              "conic-gradient(from 0deg, rgba(56,189,248,0.5), rgba(168,85,247,0.4), rgba(56,189,248,0.5))",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
          }}
        />
        {/* Inner ring of small orbiting data specks for depth */}
        <div
          className="absolute inset-10"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}
        >
          {speckColors.map((colorClass, i) => (
            <OrbitSpeck
              key={i}
              radius={radius - 70}
              duration={10 + i * 2}
              delay={i * 1.5}
              colorClass={colorClass}
            />
          ))}
        </div>
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}
        >
          {orbitItems.map((item, i) => (
            <OrbitIcon
              key={i}
              item={item}
              categoryType={item.categoryType}
              radius={radius}
              duration={duration}
              delay={(duration / orbitItems.length) * i}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const SkillCard = ({ category, items, index, categoryType }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }
    }
  };

  const getCategoryGlow = () => CATEGORY_STYLES[categoryType]?.glow || "hover:shadow-gray-500/30 hover:border-gray-400/50";

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`relative group backdrop-blur-sm bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-6 transition-all duration-500 ${getCategoryGlow()} hover:bg-black/[0.06] dark:hover:bg-white/[0.08]`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/5 dark:via-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 relative">
        <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          {category}
        </span>
        <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-black/40 dark:from-white/50 to-transparent rounded-full" />
      </h3>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <SkillItem
            key={idx}
            item={item}
            categoryType={categoryType}
          />
        ))}
      </div>
    </motion.div>
  );
};

const SkillItem = ({ item, categoryType }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getIconColor = () => CATEGORY_STYLES[categoryType]?.iconGlow || "bg-gray-400";

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex items-center gap-3 p-3 rounded-xl bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 transition-all duration-300 cursor-pointer group/item"
    >
      <div className={`relative flex-shrink-0 transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
        <div className={`absolute inset-0 ${getIconColor()} blur-md opacity-0 group-hover/item:opacity-30 transition-opacity duration-300`} />
        <SkillIcon
          item={item}
          imgClassName="relative w-8 h-8 object-contain filter brightness-0 dark:invert"
          fallbackClassName={`relative w-8 h-8 rounded-full ${getIconColor()} flex items-center justify-center text-xs font-bold text-white`}
        />
      </div>

      <motion.span
        animate={{ opacity: isHovered ? 0 : 1, scale: isHovered ? 0.95 : 1 }}
        transition={{ duration: 0.2 }}
        className="text-gray-700 dark:text-gray-200 font-medium text-sm flex-1"
      >
        <ShatterText text={item.name} />
      </motion.span>
    </div>
  );
};

export default function Skills() {
  const [skills] = useState(skill);
  const orbitItems = skills.map((category) => ({ ...category.items[0], categoryType: category.type }));

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-950 dark:via-black dark:to-gray-950 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-500">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/5 dark:from-purple-900/10 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Title Animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h1>
          <motion.div
            className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-[length:200%_100%]"
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            End-to-end ERP expertise across{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent font-semibold">
              Odoo Development, Python, and PostgreSQL
            </span>
          </p>
        </motion.div>

        {/* Rotating globe with orbiting skill satellites */}
        <SkillGlobe orbitItems={orbitItems} />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, index) => (
            <SkillCard
              key={index}
              category={category.name}
              items={category.items}
              index={index}
              categoryType={category.type}
            />
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-16 pt-8 border-t border-black/10 dark:border-white/10"
        >
          <div className="flex flex-wrap justify-center gap-6">
            {skill.map((category) => (
              <div key={category.type} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full border ${CATEGORY_STYLES[category.type]?.dot || "bg-gray-500/30 border-gray-400/50"}`} />
                <span className="text-sm text-gray-600 dark:text-gray-400">{category.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}