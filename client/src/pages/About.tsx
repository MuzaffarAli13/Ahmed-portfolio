import { motion } from 'framer-motion';
import { Users, Award, Clock, Target } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const stats = [
  { icon: Clock, label: 'Years Experience', value: '4+', color: 'text-blue-500' },
  { icon: Target, label: 'Projects Completed', value: '50+', color: 'text-green-500' },
  { icon: Users, label: 'Happy Clients', value: '25+', color: 'text-purple-500' },
  { icon: Award, label: 'Years Prompt Engineering', value: '3+', color: 'text-orange-500' },
];

const milestones = [
  {
    title: 'AI Agent Development Expert',
    description: 'Specializing in advanced AI voice/chat agents with real-time integrations',
    color: 'gradient-ocean',
  },
  {
    title: 'Full Stack Developer',
    description: 'Building scalable web applications with modern tech stacks',
    color: 'gradient-aurora',
  },
  {
    title: 'Prompt Engineer',
    description: '3+ years optimizing AI models and prompts for optimal performance',
    color: 'bg-green-500',
  },
];

export default function About() {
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
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 gradient-ocean mx-auto mb-8 rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Professional Description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="glass-card p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-semibold text-slate-text mb-4">
                  Professional Journey
                </h3>
                <div className="space-y-4 text-slate-text/80">
                  <p>
                    With <strong>4 years of experience in development</strong>, I have established myself as a versatile{' '}
                    <strong>Full Stack Web Developer and Full Stack AI Engineer</strong>.
                  </p>

                  <p>
                    I am skilled in cutting-edge <strong>No-Code Platforms like Vapi, n8n, Relevance AI, and Twilio</strong>, enabling rapid prototyping and deployment of complex solutions.
                  </p>

                  <p>
                    My technical expertise spans <strong>Python, React, Next.js, HTML, CSS, JavaScript, Node.js, Express.js, MongoDB, and databases</strong>, providing a comprehensive foundation for full-stack development.
                  </p>

                  <p>
                    As an <strong>AI Agent Development Expert</strong>, I specialize in building and deploying advanced AI voice/chat agents with real-time integrations, leveraging{' '}
                    <strong>3 years of experience as a Prompt Engineer</strong>.
                  </p>

                  <p className="font-medium text-primary">
                    I am passionate about building advanced applications, solving technical challenges, and creating scalable solutions that make a real impact.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="glass-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + 0.1 * index }}
                      className="text-3xl font-bold gradient-text"
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Career Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <h3 className="text-2xl font-semibold text-slate-text mb-8 text-center">
              Career Highlights
            </h3>
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + 0.1 * index }}
                  className="glass-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-3 h-3 ${milestone.color} rounded-full mt-2 flex-shrink-0`} />
                    <div>
                      <h4 className="font-semibold text-slate-text text-lg mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
