import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/experience';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { formatDate } from '../utils/helpers';

/**
 * System Timeline - Experience and education timeline
 */
export function SystemTimeline() {
  const sectionRef = useRef(null);

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'work':
        return 'bg-primary-container';
      case 'education':
        return 'bg-tertiary-container';
      case 'certification':
        return 'bg-secondary-container';
      default:
        return 'bg-surface-container-high';
    }
  };

  const getTypeLabel = (type) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-20 bg-surface border-t border-outline-variant relative overflow-hidden"
    >
      {/* Animated timeline background */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-tertiary-fixed to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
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
            &gt; SYSTEM TIMELINE
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Career History
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-tertiary to-primary"></div>

          {/* Timeline Items */}
          <div className="space-y-8 md:pl-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="reveal-item"
              >
                {/* Timeline Dot with Radar Blip */}
                <motion.div 
                  className="absolute left-0 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary-fixed bg-surface hidden md:block"
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(168, 232, 255, 0.7)',
                      '0 0 0 8px rgba(168, 232, 255, 0)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Card */}
                <Card withAccent className="border-l-4 border-primary">
                  <div className="space-y-4">
                    {/* Type Badge */}
                    <div className="flex items-start justify-between gap-4">
                      <Badge variant={item.type === 'work' ? 'default' : 'success'} size="sm">
                        {getTypeLabel(item.type)}
                      </Badge>
                      <span className="font-mono text-xs text-on-surface-variant whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    {/* Title & Company */}
                    <div>
                      <h3 className="text-xl font-headline font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <p className="text-on-surface-variant text-sm mt-1">
                        {item.company}
                      </p>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {item.highlights.map((highlight, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="text-tertiary mt-1 text-xs">→</span>
                          <span className="text-on-surface-variant text-sm">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
