import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';

const categories = ['all', 'frontend', 'backend', 'ai', 'nocode'];
const categoryLabels = {
  all: 'All',
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'AI',
  nocode: 'No-Code',
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills = activeFilter === 'all' 
    ? skills 
    : skills.filter(skill => skill.category.includes(activeFilter));

  return (
    <PageTransition>
      <section className="py-20 bg-gradient-to-br from-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-slate-text mb-6"
            >
              My <span className="gradient-text">Skills</span>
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
              A comprehensive toolkit spanning full-stack development, AI engineering, and no-code platforms
            </motion.p>
          </div>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center mb-12"
          >
            <div className="glass-card rounded-2xl p-2 shadow-lg">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                      activeFilter === category
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                    }`}
                    data-testid={`filter-${category}`}
                  >
                    {categoryLabels[category as keyof typeof categoryLabels]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.05,
                    layout: { duration: 0.3 }
                  }}
                >
                  <SkillCard {...skill} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Skills Summary */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-16 text-center"
          >
            <div className="glass-card rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-slate-text mb-4">
                Expertise Overview
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                My skill set combines traditional web development with cutting-edge AI technologies and modern no-code solutions. 
                This unique combination allows me to deliver comprehensive solutions that leverage both technical depth and 
                rapid development capabilities, ensuring optimal results for every project.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
