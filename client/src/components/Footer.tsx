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
    <footer className="bg-white border-t border-slate-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="text-3xl font-bold gradient-text mb-4">AR</div>
            <p className="text-muted-foreground">
              Full-stack web & AI engineer crafting modern products with performance, polish, and personality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <a className="block text-muted-foreground hover:text-primary transition-colors duration-200">
                    {item.name}
                  </a>
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold text-foreground mb-4">Follow Me</h4>
            <div className="flex justify-center md:justify-end space-x-4">
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-border pt-8 text-center">
          <p className="text-muted-foreground">
            © {currentYear} Ahmed ur Rehman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
