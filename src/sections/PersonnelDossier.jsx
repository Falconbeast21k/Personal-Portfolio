import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

/**
 * Personnel Dossier - Profile section with stats
 */
export function PersonnelDossier() {
  const sectionRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
      id="about"
      className="py-20 bg-surface-container-lowest border-t border-outline-variant relative overflow-hidden"
    >
      {/* Radar grid background */}
      <div className="absolute inset-0 radar-grid opacity-30 pointer-events-none" />
      
      {/* Radar corners */}
      <div className="absolute radar-corner top-left pointer-events-none" />
      <div className="absolute radar-corner top-right pointer-events-none" />
      <div className="absolute radar-corner bottom-left pointer-events-none" />
      <div className="absolute radar-corner bottom-right pointer-events-none" />
      
      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="font-mono text-xs text-primary uppercase mb-2">
            &gt; PERSONNEL DOSSIER
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Professional Profile
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Bio Card */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card variant="elevated" withAccent>
              <div className="space-y-4">
                <div className="font-mono text-xs text-primary-fixed-dim uppercase">
                  &gt; BIOGRAPHY
                </div>
                <p className="text-on-surface text-lg leading-relaxed">
                  {portfolio.bio}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <div>
                    <p className="font-mono text-xs text-on-surface-variant mb-1">
                      EMAIL:
                    </p>
                    <a
                      href={`mailto:${portfolio.email}`}
                      className="text-primary hover:text-primary-fixed transition-colors"
                    >
                      {portfolio.email}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-on-surface-variant mb-1">
                      LOCATION:
                    </p>
                    <p className="text-on-surface">{portfolio.location}</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Stats Card */}
          <motion.div variants={itemVariants}>
            <Card variant="elevated" withAccent>
              <div className="space-y-6">
                <div className="font-mono text-xs text-primary-fixed-dim uppercase">
                  &gt; STATISTICS
                </div>
                {portfolio.stats.map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="text-3xl font-bold text-primary">
                      {stat.value}
                    </div>
                    <p className="font-mono text-xs text-on-surface-variant">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Quick Skills Badges */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-outline-variant"
        >
          <div className="font-mono text-xs text-primary uppercase mb-4">
            &gt; KEY COMPETENCIES
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              'Embedded Systems',
              'IoT Solutions',
              'Real-Time Systems',
              'Signal Processing',
              'C/C++',
              'MQTT',
              'PCB Design',
            ].map((skill, i) => (
              <Badge key={i} variant="default" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
