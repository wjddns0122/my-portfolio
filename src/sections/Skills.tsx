import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SKILLS } from "@/data";

function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-accent/50 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <motion.p
        className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Tech Stack
      </motion.p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text">기술적 깊이</span>
      </h2>
      <p className="text-muted-foreground mb-12 max-w-xl">
        단순 나열이 아닌, 숙련도와 관심 분야로 정의합니다.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILLS.map((category, catIdx) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
              {category.category}
            </h3>
            <div className="space-y-5">
              {category.items.map((item, itemIdx) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  level={item.level}
                  delay={catIdx * 0.1 + itemIdx * 0.1}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
