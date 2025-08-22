import { Link } from 'wouter';
import SocialLinks from './SocialLinks';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <div className="w-14 h-14 bg-gradient-ocean rounded-2xl flex items-center justify-center text-white font-bold text-2xl mr-4 shadow-lg">
                AR
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">Ahmed ur Rehman</h3>
                <p className="text-cyan-400 font-semibold text-lg">Tech Enthusiast</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8 text-lg">
              Full-stack web & AI engineer with <strong className="text-white">4+ years of experience</strong> crafting modern, scalable solutions with cutting-edge technologies.
            </p>
            
            {/* Key Skills */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <div className="text-cyan-400 font-semibold text-sm">Frontend</div>
                <div className="text-white text-xs">React • Next.js • TypeScript</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <div className="text-purple-400 font-semibold text-sm">Backend</div>
                <div className="text-white text-xs">Python • Node.js • MongoDB</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <div className="text-green-400 font-semibold text-sm">AI/ML</div>
                <div className="text-white text-xs">Agent Development • Prompt Engineering</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <div className="text-orange-400 font-semibold text-sm">No-Code</div>
                <div className="text-white text-xs">Vapi • n8n • Relevance AI</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start space-x-4">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-white mb-6 flex items-center justify-center lg:justify-start">
              <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
              Quick Navigation
            </h4>
            <div className="space-y-3">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <span className="block text-slate-300 hover:text-cyan-400 transition-all duration-200 cursor-pointer hover:translate-x-1 text-lg">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
            
            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">4+</div>
                <div className="text-slate-400 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">50+</div>
                <div className="text-slate-400 text-sm">Projects Done</div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-white mb-6 flex items-center justify-center lg:justify-start">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
              Let's Connect
            </h4>
            
            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-cyan-400/50 transition-all duration-300">
                <div className="text-cyan-400 font-semibold mb-1">Email</div>
                <div className="text-white">ahmednoob78@gmail.com</div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-green-400/50 transition-all duration-300">
                <div className="text-green-400 font-semibold mb-1">WhatsApp</div>
                <div className="text-white">+92 335 3083656</div>
              </div>
              
              <div className="bg-emerald-500/20 backdrop-blur-sm rounded-xl p-4 border border-emerald-400/30">
                <div className="flex items-center justify-center lg:justify-start">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse mr-3"></div>
                  <span className="text-emerald-300 font-semibold">Available for Projects</span>
                </div>
                <div className="text-emerald-200 text-sm mt-1">Freelance & Long-term Opportunities</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-slate-400 text-sm">
                © {currentYear} Ahmed ur Rehman. All rights reserved.
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Built with React, TypeScript & Framer Motion
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-slate-400 text-sm">Pakistan 🇵🇰</div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
