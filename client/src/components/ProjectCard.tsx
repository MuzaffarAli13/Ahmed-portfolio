import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import CTAButton from './CTAButton';

interface ProjectCardProps {
  title: string;
  description: string;
  url: string;
  tags: string[];
  gradient: string;
}

export default function ProjectCard({
  title,
  description,
  url,
  tags,
  gradient,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -8, 
        rotateX: 5,
        scale: 1.02 
      }}
      className="glass-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
      data-testid={`project-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Project Preview */}
      <div className={`h-48 ${gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-4 left-4 right-4">
          <div className="flex items-center justify-between text-white">
            <div className="w-3 h-3 bg-white/70 rounded-full" />
            <div className="w-3 h-3 bg-white/70 rounded-full" />
            <div className="w-3 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 text-white opacity-90">
          <div className="text-2xl font-bold">{title.charAt(0)}</div>
        </div>
        
        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-primary/90 flex items-center justify-center"
        >
          <ExternalLink className="w-12 h-12 text-white" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
          <div className="flex gap-1">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <p className="text-muted-foreground mb-4">{description}</p>
        
        <CTAButton
          href={url}
          external
          variant="primary"
          className="w-full"
          data-testid={`project-link-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          View Live Project
        </CTAButton>
      </div>
    </motion.div>
  );
}
