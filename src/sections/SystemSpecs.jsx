import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

/**
 * System Specs - Skills section with 3-column grid
 */
export function SystemSpecs() {
  const sectionRef = useRef(null);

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
      id="skills"
      className="py-20 bg-surface border-t border-outline-variant"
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
            &gt; SYSTEM SPECIFICATIONS
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Technical Arsenal
          </h2>
        </motion.div>

        {/* Skills Grid - 2 columns on mobile, 3 on desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skillGroup, i) => (
            <motion.div key={i} variants={itemVariants} className="reveal-item">
              <Card withAccent className="h-full">
                <div className="space-y-4">
                  <h3 className="font-headline font-bold text-lg text-primary">
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-3">
                    {skillGroup.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="text-tertiary mt-1 flex-shrink-0">▪</span>
                        <span className="text-on-surface-variant text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-outline-variant"
        >
          <div className="font-mono text-xs text-primary uppercase mb-6">
            &gt; ACTIVE TECHNOLOGIES
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              'STM32',
              'ARM Cortex-M',
              'RTOS',
              'MQTT',
              'LoRaWAN',
              'BLE',
              'Python',
              'C/C++',
              'JavaScript',
              'React',
              'Node.js',
              'Docker',
              'Git',
              'AWS',
              'PostgreSQL',
            ].map((tech, i) => (
              <Badge key={i} variant="status" size="sm">
                {tech}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
