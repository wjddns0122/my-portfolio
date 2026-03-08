import { motion } from "framer-motion";
import { Users, Megaphone, Brain, Shield, type LucideIcon } from "lucide-react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ABOUT, PERSONAL } from "@/data";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Megaphone,
  Brain,
  Shield,
};

export function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Text */}
        <div>
          <motion.p
            className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">{PERSONAL.title}</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {ABOUT.description.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
        </div>

        {/* Right: Strength cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ABOUT.strengths.map((strength, i) => {
            const Icon = iconMap[strength.icon];
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-violet-500/30 transition-colors group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-violet-500/30 group-hover:to-blue-500/30 transition-colors">
                  <Icon size={20} className="text-violet-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {strength.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {strength.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
