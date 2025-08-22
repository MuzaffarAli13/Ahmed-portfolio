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
    <footer className="bg-gradient-to-br from-slate-50 to-white border-t border-slate-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <div className="w-12 h-12 bg-gradient-ocean rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                AR
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-text">Ahmed ur Rehman</h3>
                <p className="text-primary font-medium">Tech Enthusiast</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0 mb-6">
              Full-stack web & AI engineer crafting modern products with performance, polish, and personality. 
              Specializing in React, Python, AI agents, and no-code solutions.
            </p>
            <div className="flex justify-center lg:justify-start space-x-4">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center lg:text-left">
            <h4 className="text-lg font-semibold text-slate-text mb-6">Quick Links</h4>
            <div className="space-y-3">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <span className="block text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center lg:text-left">
            <h4 className="text-lg font-semibold text-slate-text mb-6">Get in Touch</h4>
            <div className="space-y-3">
              <div className="text-muted-foreground">
                <span className="block font-medium text-slate-text">Email</span>
                ahmednoob78@gmail.com
              </div>
              <div className="text-muted-foreground">
                <span className="block font-medium text-slate-text">Phone</span>
                03353083656
              </div>
              <div className="text-muted-foreground">
                <span className="block font-medium text-slate-text">Available for</span>
                Freelance & Long-term Projects
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm mb-4 md:mb-0">
              © {currentYear} Ahmed ur Rehman. All rights reserved.
            </p>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="font-medium">Available for new projects</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
