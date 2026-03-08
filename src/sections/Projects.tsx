import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Lightbulb, Wrench, Zap } from "lucide-react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PROJECTS } from "@/data";
import type { Project } from "@/data/types";

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group cursor-pointer rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden hover:border-violet-500/30 transition-all"
    >
      {/* Gradient header */}
      <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground group-hover:text-violet-400 transition-colors">
            {project.name}
          </h3>
          <ExternalLink
            size={16}
            className="text-muted-foreground group-hover:text-violet-400 transition-colors mt-1"
          />
        </div>
        <p className="text-sm text-violet-400 mb-3">{project.role}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs rounded-full bg-accent/50 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl border border-border/50 bg-card backdrop-blur-md shadow-2xl overflow-hidden"
      >
        {/* Gradient header */}
        <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {project.name}
              </h2>
              <p className="text-sm text-violet-400 mt-1">{project.role}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-accent/50 transition-colors"
              aria-label="Close"
            >
              <X size={20} className="text-muted-foreground" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb size={16} className="text-red-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  Problem
                </h4>
                <p className="text-sm text-muted-foreground">
                  {project.problem}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Wrench size={16} className="text-blue-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  Solution
                </h4>
                <p className="text-sm text-muted-foreground">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Zap size={16} className="text-green-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  Impact
                </h4>
                <p className="text-sm text-muted-foreground">
                  {project.impact}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border/50">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs rounded-full bg-accent/50 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.link || project.github) && (
            <div className="flex gap-3 mt-6">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-medium hover:from-violet-500 hover:to-blue-500 transition-all"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border/50 text-foreground text-sm font-medium hover:bg-accent/50 transition-all"
                >
                  <Github size={14} />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <SectionWrapper id="projects">
      <motion.p
        className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Key Projects
      </motion.p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text">경험의 증명</span>
      </h2>
      <p className="text-muted-foreground mb-12 max-w-xl">
        Problem → Solution → Impact 구조로 정의된 프로젝트들입니다.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
