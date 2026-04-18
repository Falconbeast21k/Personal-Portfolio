import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { portfolio } from '../data/portfolio';
import { socials } from '../data/socials';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

// Initialize EmailJS with public key from environment
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

if (publicKey) {
  emailjs.init(publicKey);
}

/**
 * Communication Console - Contact form section
 */
export function CommunicationConsole() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Check if EmailJS is configured
    if (!publicKey || !serviceId || !templateId) {
      setStatus('error');
      setMessage('Email configuration missing. Please check environment variables.');
      return;
    }

    try {
      // Send email via EmailJS
      const result = await emailjs.send(serviceId, templateId, {
        to_email: portfolio.email, // Send to your email
        from_name: formState.name,
        from_email: formState.email,
        subject: formState.subject,
        message: formState.message,
      });

      if (result.status === 200) {
        setStatus('success');
        setMessage('✓ Message sent successfully! I will get back to you soon.');
        setFormState({
          name: '',
          email: '',
          subject: '',
          message: '',
        });

        // Reset message after 5 seconds
        setTimeout(() => {
          setStatus('idle');
          setMessage('');
        }, 5000);
      }
    } catch (error) {
      setStatus('error');
      setMessage('✗ Failed to send message. Please try again.');
      console.error('EmailJS Error:', error);

      // Auto-reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="font-mono text-xs text-primary uppercase mb-2">
            &gt; COMMUNICATION CONSOLE
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Get in Touch
          </h2>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 w-full"
        >
          {/* Contact Info & Social Links */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            {/* Quick Info */}
            <Card variant="elevated" withAccent>
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-xs text-on-surface-variant mb-1">
                    EMAIL
                  </p>
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="text-primary hover:text-primary-fixed transition-colors break-all text-sm"
                  >
                    {portfolio.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs text-on-surface-variant mb-1">
                    PHONE
                  </p>
                  <a
                    href={`tel:${portfolio.phone}`}
                    className="text-primary hover:text-primary-fixed transition-colors text-sm"
                  >
                    {portfolio.phone}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs text-on-surface-variant mb-1">
                    LOCATION
                  </p>
                  <p className="text-on-surface text-sm">{portfolio.location}</p>
                </div>
              </div>
            </Card>

            {/* Social Links */}
            <Card variant="elevated" withAccent>
              <div className="space-y-3">
                <p className="font-mono text-xs text-on-surface-variant uppercase mb-3">
                  Social Channels
                </p>
                <div className="flex flex-col gap-2">
                  {socials.map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:text-primary-fixed transition-colors text-sm"
                    >
                      <span>→</span>
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-outline-variant text-center"
        >
          <p className="font-mono text-xs text-on-surface-variant mb-4">
            &gt; END OF TRANSMISSION
          </p>
          <p className="text-on-surface-variant">
            © {new Date().getFullYear()} {portfolio.name} • All systems operational •{' '}
            <span className="text-tertiary animate-pulse">●</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
