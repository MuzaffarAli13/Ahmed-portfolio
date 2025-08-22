import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SkillCardProps {
  name: string;
  description: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  progress: number;
  icon: LucideIcon;
  category: string[];
  gradient: string;
}

const levelColors = {
  Expert: 'bg-emerald-100 text-emerald-800',
  Advanced: 'bg-blue-100 text-blue-800',
  Proficient: 'bg-amber-100 text-amber-800',
};

export default function SkillCard({
  name,
  description,
  level,
  progress,
  icon: Icon,
  category,
  gradient,
}: SkillCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
      data-category={category}
      data-testid={`skill-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center text-white`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${levelColors[level]}`}>
          {level}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      
      <div className="w-full bg-muted rounded-full h-2">
        <motion.div
          className="skill-progress bg-gradient-ocean h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </div>
      
      <div className="text-right text-xs text-muted-foreground mt-1">
        {progress}%
      </div>
    </motion.div>
  );
}
