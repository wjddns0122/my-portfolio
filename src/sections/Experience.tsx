import { motion } from "framer-motion";
import { Briefcase, Users, Heart, type LucideIcon } from "lucide-react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EXPERIENCES } from "@/data";

const typeIcon: Record<string, LucideIcon> = {
  leadership: Users,
  community: Heart,
  project: Briefcase,
};

const typeColor: Record<string, string> = {
  leadership: "from-violet-500 to-purple-600",
  community: "from-emerald-500 to-teal-500",
  project: "from-blue-500 to-cyan-500",
};

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <motion.p
        className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Experience
      </motion.p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12">
        <span className="gradient-text">경험의 여정</span>
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-500 opacity-30" />

        {EXPERIENCES.map((exp, i) => {
          const Icon = typeIcon[exp.type];
          const isLeft = i % 2 === 0;

          return (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`relative flex items-start gap-6 mb-12 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br ${typeColor[exp.type]} flex items-center justify-center shadow-lg z-10`}
              >
                <Icon size={14} className="text-white" />
              </div>

              {/* Content card */}
              <div
                className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                }`}
              >
                <div className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-violet-500/30 transition-colors">
                  <span className="inline-block px-3 py-1 text-xs rounded-full bg-gradient-to-r from-violet-500/20 to-blue-500/20 text-violet-400 mb-3">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-violet-400 mb-3">
                    {exp.organization}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>

              {/* Spacer for alternation */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
