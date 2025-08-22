import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import CTAButton from '../components/CTAButton';
import SocialLinks from '../components/SocialLinks';
import profileImage from '@assets/ahmed-profile_1755874834417.jpg';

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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <PageTransition>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-slate-50/30 to-cyan-500/5">
        {/* Animated Background Blobs */}
        <div className="blob-bg top-10 left-10 w-72 h-72" />
        <div className="blob-bg bottom-20 right-20 w-96 h-96" style={{ animationDelay: '-10s' }} />
        <div className="blob-bg top-1/2 left-1/3 w-80 h-80" style={{ animationDelay: '-20s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <motion.h1 
                  variants={itemVariants}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-text leading-tight"
                >
                  Welcome, my name is{' '}
                  <span className="gradient-text">Ahmed ur Rehman</span>{' '}
                  and I am a{' '}
                  <span className="gradient-text">Tech Enthusiast</span>
                </motion.h1>
                
                <motion.p 
                  variants={itemVariants}
                  className="text-xl text-slate-text/70 max-w-2xl leading-relaxed"
                >
                  Full-stack web & AI engineer crafting modern products with performance, polish, and personality.
                </motion.p>
              </div>

              {/* CTA Buttons */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <CTAButton
                  href="/projects"
                  variant="primary"
                  size="lg"
                  data-testid="view-projects-button"
                >
                  View Projects
                  <ArrowRight className="w-5 h-5 ml-2" />
                </CTAButton>
                
                <CTAButton
                  href="https://wa.me/923353083656"
                  variant="outline"
                  size="lg"
                  external
                  data-testid="hire-me-button"
                >
                  Hire Me on WhatsApp
                  <MessageCircle className="w-5 h-5 ml-2" />
                </CTAButton>
              </motion.div>

              {/* Social Icons Row */}
              <motion.div 
                variants={itemVariants}
                className="flex justify-center lg:justify-start space-x-6 pt-8"
              >
                <span className="text-sm text-slate-500 font-medium mr-4">Follow me:</span>
                <div className="flex space-x-4">
                  <SocialLinks />
                </div>
              </motion.div>
            </motion.div>

            {/* Professional Image */}
            <motion.div 
              variants={itemVariants}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute inset-0 gradient-ocean rounded-2xl blur-2xl opacity-30 animate-pulse-glow" />
                <motion.img
                  src={profileImage}
                  alt="Ahmed ur Rehman - Professional Photo"
                  className="relative z-10 w-80 h-80 object-cover rounded-2xl shadow-2xl animate-float ring-4 ring-white/50 hover:scale-105 transition-transform duration-500"
                  whileHover={{ scale: 1.05 }}
                  data-testid="profile-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-400"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-slate-300 rounded-full mt-2" />
            </div>
          </motion.div>
        </motion.div>
      </section>
    </PageTransition>
  );
}
