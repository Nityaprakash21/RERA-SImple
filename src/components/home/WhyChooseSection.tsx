import { motion } from 'framer-motion';
import { Certificate, Lightbulb, Users, Trophy, Shield } from '@phosphor-icons/react';

const WhyChooseSection = () => {
  const reasons = [
    {
      icon: Certificate,
      title: 'Specialised RERA Expertise',
      description: 'Dedicated professionals with in-depth knowledge of the Real Estate Act and state-specific rules.',
    },
    {
      icon: Lightbulb,
      title: 'End-to-End RERA Solutions',
      description: 'From registration, quarterly compliance, legal advisory to dispute resolution for developers, agents, and homebuyers.',
    },
    {
      icon: Users,
      title: 'Client-Centric Approach',
      description: 'Tailored solutions, timely delivery, clear communication, reduced compliance risk, and enhanced transparency.',
    },
    {
      icon: Trophy,
      title: 'Proven Track Record',
      description: 'Successfully handled 350+ filings, avoiding penalties and streamlining documentation across India.',
    },
    {
      icon: Shield,
      title: 'Ethical & Transparent Practices',
      description: 'Built on integrity, transparency, honest assessments, and long-term client relationships.',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Why Choose RERA Simple?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner for comprehensive RERA compliance and advisory services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                    <reason.icon size={24} weight="light" className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="glass rounded-2xl p-8 text-center"
        >
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Partner with us for reliable, efficient, and expert RERA consultancy. Let us help you navigate the complexities of RERA with confidence and clarity.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
