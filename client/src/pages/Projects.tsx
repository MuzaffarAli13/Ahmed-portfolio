import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProjectCard from '../components/ProjectCard';
import CTAButton from '../components/CTAButton';
import { projects } from '../data/projects';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <PageTransition>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-slate-text mb-6"
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 gradient-ocean mx-auto mb-8 rounded-full"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-slate-text/70 max-w-3xl mx-auto"
            >
              Innovative solutions showcasing expertise in AI, web development, and modern technologies
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>

          {/* View More Projects CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center mt-12"
          >
            <CTAButton
              href="https://github.com/ahmedpytech"
              external
              variant="primary"
              size="lg"
              data-testid="github-button"
            >
              <Github className="w-5 h-5 mr-2" />
              View More on GitHub
            </CTAButton>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
