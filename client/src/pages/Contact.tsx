import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Copy, QrCode, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import CTAButton from '../components/CTAButton';

export default function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ahmednoob78@gmail.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <PageTransition>
      <section className="py-20 bg-gradient-to-br from-slate-50/50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-slate-text mb-6"
            >
              Let's Work <span className="gradient-text">Together</span>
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
              className="text-xl text-slate-text/70 max-w-2xl mx-auto"
            >
              Available for freelance projects and long-term collaborations. Let's build something amazing together!
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* WhatsApp Contact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 gradient-ocean rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-text mb-2">WhatsApp</h3>
              <p className="text-2xl font-bold text-primary mb-4">03353083656</p>
              <p className="text-muted-foreground mb-6">
                Quick response guaranteed. Perfect for project discussions and urgent queries.
              </p>
              <CTAButton
                href="https://wa.me/923353083656"
                external
                variant="primary"
                className="w-full"
                data-testid="whatsapp-button"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Message on WhatsApp
              </CTAButton>
            </motion.div>

            {/* Email Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="glass-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 gradient-aurora rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-text mb-2">Email</h3>
              <p className="text-lg font-semibold text-primary mb-4">
                ahmednoob78@gmail.com
              </p>
              <p className="text-muted-foreground mb-6">
                For detailed project proposals and professional communication.
              </p>
              <CTAButton
                onClick={copyEmail}
                variant="secondary"
                className="w-full"
                data-testid="copy-email-button"
              >
                {emailCopied ? (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Email Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Email Address
                  </>
                )}
              </CTAButton>
            </motion.div>
          </div>

          {/* QR Code Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center mb-8"
          >
            <div className="glass-card rounded-2xl p-8 shadow-lg inline-block">
              <h3 className="text-lg font-semibold text-slate-text mb-4">
                Scan to Connect on WhatsApp
              </h3>
              {/* QR Code placeholder */}
              <div className="w-32 h-32 bg-muted rounded-xl mx-auto flex items-center justify-center mb-4">
                <QrCode className="w-16 h-16 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Scan with your phone camera
              </p>
            </div>
          </motion.div>

          {/* Availability Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium">Available for new projects</span>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
