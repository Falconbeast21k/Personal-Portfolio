import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

/**
 * Mission Log - Projects section with grid layout
 */
export function MissionLog() {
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

  const statusColor = {
    OPERATIONAL: 'success',
    ACTIVE: 'default',
    IN_DEVELOPMENT: 'alert',
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 bg-surface-container-lowest border-t border-outline-variant relative overflow-hidden"
    >
      {/* Animated radar background pulse */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          animate={{ 
            boxShadow: [
              'inset 0 0 40px rgba(168, 232, 255, 0.1)',
              'inset 0 0 80px rgba(168, 232, 255, 0.2)',
              'inset 0 0 40px rgba(168, 232, 255, 0.1)'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
      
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
            &gt; MISSION LOG
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Deployed Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id} 
              variants={itemVariants} 
              className="reveal-item"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 30px rgba(168, 232, 255, 0.4)'
              }}
            >
              <Card withAccent className="h-full flex flex-col relative overflow-hidden group">
                <div className="space-y-4 flex-1">
                  {/* Project Icon & Status */}
                  <div className="flex items-start justify-between">
                    <div className="text-3xl">{project.icon}</div>
                    <Badge variant={statusColor[project.status]} size="xs">
                      {project.status.replace('_', ' ')}
                    </Badge>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-headline font-bold text-on-surface">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-on-surface-variant">
                    {project.description}
                  </p>

                  {/* Impact */}
                  <div className="pt-2">
                    <p className="font-mono text-xs text-primary-fixed-dim mb-1">
                      Impact:
                    </p>
                    <p className="text-sm text-tertiary">{project.impact}</p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <Badge key={i} variant="default" size="xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="default" size="xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-4 border-t border-outline-variant mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    Code
                  </Button>
                  {project.live && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(project.live, '_blank')}
                    >
                      Live
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
