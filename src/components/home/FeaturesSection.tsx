import { motion } from 'framer-motion';
import { ShieldCheck, ClockCounterClockwise, Briefcase, ChartLine } from '@phosphor-icons/react';

const FeaturesSection = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Comprehensive Documentation Support',
      points: [
        'Complete document preparation and verification',
        'Format compliance and quality checks',
        'Digital repository management',
        'Ready-for-submission documentation',
      ],
    },
    {
      icon: ClockCounterClockwise,
      title: 'Timely Compliance & Reporting',
      points: [
        'Automated quarterly update reminders',
        'Progress tracking and reporting',
        'Deadline management and alerts',
        'Zero-delay submission record',
      ],
    },
    {
      icon: Briefcase,
      title: 'Expert Legal & Regulatory Advisory',
      points: [
        'State-specific RERA guidance',
        'Regulatory change updates',
        'Dispute resolution support',
        'Compliance strategy planning',
      ],
    },
    {
      icon: ChartLine,
      title: 'Transparent Tracking & Communication',
      points: [
        'Real-time project status updates',
        'Dedicated compliance dashboard',
        'Regular progress reports',
        'Direct expert consultation',
      ],
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Key Features of Our RERA Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive features designed to make RERA compliance effortless
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                    <feature.icon size={28} weight="light" className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
              </div>
              <ul className="space-y-3">
                {feature.points.map((point, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <span className="text-sm text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
