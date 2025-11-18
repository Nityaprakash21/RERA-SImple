import { motion } from 'framer-motion';
import { 
  FileText, 
  ChartLineUp, 
  ClockClockwise, 
  PencilSimple, 
  Gavel, 
  XCircle, 
  IdentificationCard 
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  const services = [
    {
      icon: FileText,
      title: 'RERA Registration',
      description: 'Complete project registration assistance with documentation, filing, and certificate procurement.',
    },
    {
      icon: ChartLineUp,
      title: 'Quarterly Progress Reports',
      description: 'Timely compliance with mandatory quarterly updates and progress documentation.',
    },
    {
      icon: ClockClockwise,
      title: 'Extension of Project',
      description: 'Expert handling of project timeline extensions with proper justification and compliance.',
    },
    {
      icon: PencilSimple,
      title: 'Correction of Project',
      description: 'Professional support for project detail corrections and plan modifications.',
    },
    {
      icon: Gavel,
      title: 'Complaint Handling',
      description: 'Representation and resolution support for RERA complaints and disputes.',
    },
    {
      icon: XCircle,
      title: 'De-Registration of Project',
      description: 'Smooth project withdrawal process with complete legal and financial compliance.',
    },
    {
      icon: IdentificationCard,
      title: 'Real Estate Agent Registration',
      description: 'Complete registration support for real estate agents under RERA.',
    },
  ];

  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Our RERA Consultancy Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized RERA advisory across India, covering every aspect of real estate compliance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary-glow/20 mb-4 group-hover:from-primary group-hover:to-primary-glow transition-all duration-300">
                <service.icon size={24} weight="light" className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
              <Link to="/services">
                <Button variant="link" className="p-0 h-auto text-primary hover:text-primary-glow">
                  View More →
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-12"
        >
          <Link to="/services">
            <Button size="lg" className="neu-button px-8 py-6">
              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
