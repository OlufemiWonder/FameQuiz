import {BarChart3, Medal, BookText, ExternalLink} from "lucide-react";
import {motion} from "framer-motion";

export default function Features() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="features">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Performance Tracking",
            desc: "Monitor your progress with detailed analytics. Compare your scores with national benchmarks and identify areas for improvement.",
            icon: <BarChart3 className="text-brand-primary" size={24} />,
            link: "View Rankings",
          },
          {
            title: "Achievement Rewards",
            desc: "Stay motivated with milestones and digital awards. Track your study streaks and earn recognition for your dedication.",
            icon: <Medal className="text-brand-primary" size={24} />,
            link: "Explore Rewards",
          },
          {
            title: "Verified Past Questions",
            desc: "Access a decade of authentic JAMB and WAEC questions. Each answer is verified with comprehensive explanations from educators.",
            icon: <BookText className="text-brand-primary" size={24} />,
            link: "Start Practicing",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{
              delay: i * 0.1,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="p-8 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all duration-500 flex flex-col items-start"
          >
            <div className="w-12 h-12 bg-brand-primary/10 rounded-fame-md flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-brand-muted text-sm leading-relaxed mb-8">
              {feature.desc}
            </p>
            <button className="text-brand-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform duration-300">
              {feature.link} <ExternalLink size={14} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
