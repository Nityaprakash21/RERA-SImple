import { motion } from 'framer-motion';
import { Users, Buildings, Briefcase, TrendUp } from '@phosphor-icons/react';

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      value: '20+',
      label: 'Expert Team Members',
    },
    {
      icon: Buildings,
      value: '350+',
      label: 'Projects Registered',
    },
    {
      icon: Briefcase,
      value: '315+',
      label: 'Retainer Projects',
    },
    {
      icon: TrendUp,
      value: '90%',
      label: 'Projects on Retainer',
      highlight: 'Highest by any agency',
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow mb-4">
                <stat.icon size={28} weight="light" className="text-white" />
              </div>
              <div className="text-3xl font-semibold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              {stat.highlight && (
                <div className="text-xs text-accent font-medium mt-2">{stat.highlight}</div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
