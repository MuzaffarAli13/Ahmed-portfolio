import { 
  Code, 
  Layers, 
  Palette, 
  Server, 
  Database, 
  HardDrive, 
  Brain, 
  MessageSquare, 
  Zap, 
  Workflow, 
  Phone, 
  Globe,
  LucideIcon
} from 'lucide-react';

export interface Skill {
  name: string;
  description: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  progress: number;
  icon: LucideIcon;
  category: string[];
  gradient: string;
}

export const skills: Skill[] = [
  // Frontend Skills
  {
    name: "React",
    description: "Modern component-based UI library",
    level: "Expert",
    progress: 95,
    icon: Code,
    category: ["frontend"],
    gradient: "gradient-ocean",
  },
  {
    name: "Next.js",
    description: "Full-stack React framework",
    level: "Expert",
    progress: 90,
    icon: Layers,
    category: ["frontend"],
    gradient: "gradient-aurora",
  },
  {
    name: "TailwindCSS",
    description: "Utility-first CSS framework",
    level: "Expert",
    progress: 95,
    icon: Palette,
    category: ["frontend"],
    gradient: "gradient-ocean",
  },
  {
    name: "JavaScript",
    description: "Dynamic web programming",
    level: "Expert",
    progress: 95,
    icon: Globe,
    category: ["frontend", "backend"],
    gradient: "bg-gradient-to-br from-yellow-500 to-orange-500",
  },
  {
    name: "HTML/CSS",
    description: "Web markup and styling",
    level: "Expert",
    progress: 98,
    icon: Code,
    category: ["frontend"],
    gradient: "bg-gradient-to-br from-orange-500 to-red-500",
  },

  // Backend Skills
  {
    name: "Python",
    description: "Versatile programming language",
    level: "Expert",
    progress: 92,
    icon: Server,
    category: ["backend", "ai"],
    gradient: "gradient-aurora",
  },
  {
    name: "Node.js",
    description: "Server-side JavaScript runtime",
    level: "Advanced",
    progress: 88,
    icon: Database,
    category: ["backend"],
    gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
  },
  {
    name: "Express.js",
    description: "Fast Node.js web framework",
    level: "Advanced",
    progress: 85,
    icon: Server,
    category: ["backend"],
    gradient: "gradient-ocean",
  },
  {
    name: "MongoDB",
    description: "NoSQL database",
    level: "Advanced",
    progress: 85,
    icon: HardDrive,
    category: ["backend"],
    gradient: "gradient-aurora",
  },

  // AI Skills
  {
    name: "AI Agent Development",
    description: "Advanced AI voice/chat agents",
    level: "Expert",
    progress: 90,
    icon: Brain,
    category: ["ai"],
    gradient: "gradient-ocean",
  },
  {
    name: "Prompt Engineering",
    description: "AI communication optimization",
    level: "Expert",
    progress: 97,
    icon: MessageSquare,
    category: ["ai"],
    gradient: "gradient-aurora",
  },

  // No-Code Skills
  {
    name: "Vapi",
    description: "Voice AI platform integration",
    level: "Advanced",
    progress: 90,
    icon: Zap,
    category: ["nocode", "ai"],
    gradient: "gradient-ocean",
  },
  {
    name: "n8n",
    description: "Workflow automation platform",
    level: "Advanced",
    progress: 87,
    icon: Workflow,
    category: ["nocode"],
    gradient: "gradient-aurora",
  },
  {
    name: "Relevance AI",
    description: "AI-powered data platform",
    level: "Advanced",
    progress: 83,
    icon: Brain,
    category: ["nocode", "ai"],
    gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    name: "Twilio",
    description: "Communication APIs integration",
    level: "Advanced",
    progress: 85,
    icon: Phone,
    category: ["nocode"],
    gradient: "bg-gradient-to-br from-red-500 to-pink-500",
  },
];
