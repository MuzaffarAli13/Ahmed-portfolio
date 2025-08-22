import { Instagram, Linkedin, Briefcase, Facebook } from 'lucide-react';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ahmed_nova_extention/',
    icon: Instagram,
    color: 'hover:text-pink-500',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmed-ur-rehman-02325b361/',
    icon: Linkedin,
    color: 'hover:text-blue-600',
  },
  {
    name: 'Fiverr',
    href: 'https://www.fiverr.com/users/ahmedpytech/',
    icon: Briefcase,
    color: 'hover:text-green-500',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61573036478049',
    icon: Facebook,
    color: 'hover:text-blue-500',
  },
];

export default function SocialLinks() {
  return (
    <>
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-muted-foreground ${link.color} transition-colors duration-200 p-2 rounded-lg hover:bg-slate-50`}
            aria-label={link.name}
            data-testid={`social-link-${link.name.toLowerCase()}`}
          >
            <Icon className="w-5 h-5" />
          </a>
        );
      })}
    </>
  );
}
