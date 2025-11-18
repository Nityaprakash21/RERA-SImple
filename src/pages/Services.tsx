import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { FileText, ChartLineUp, ClockClockwise, PencilSimple, Gavel, XCircle, IdentificationCard } from '@phosphor-icons/react';

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: 'RERA Registration',
      description: 'Complete project registration assistance with end-to-end documentation, online filing, and certificate procurement. We handle all complexities of the registration process.',
      details: [
        'Document compilation and verification',
        'Form A and Form B preparation',
        'Online portal submission',
        'Authority correspondence',
        'Registration certificate procurement',
      ],
    },
    {
      icon: ChartLineUp,
      title: 'Quarterly Progress Reports',
      description: 'Mandatory periodic updates to ensure continuous compliance. We manage all quarterly submissions with accurate data and timely filing.',
      details: [
        'Progress data compilation',
        'Financial statement preparation',
        'Document upload management',
        'Portal update handling',
        'Compliance tracking and reminders',
      ],
    },
    {
      icon: ClockClockwise,
      title: 'Extension of Project',
      description: 'Expert support for project timeline extensions under Section 5, 6, and 7 of RERA Act with proper justification and allottee consent management.',
      details: [
        '1-year extension processing',
        'Allottee consent management (Format B)',
        'Justification documentation',
        'Authority representation',
        'Approval procurement',
      ],
    },
    {
      icon: PencilSimple,
      title: 'Correction of Project',
      description: 'Comprehensive correction module support for project detail updates, cost revisions, and sanctioned plan modifications.',
      details: [
        'Project detail corrections',
        'Revised cost estimates (Form 1, 2, 3)',
        'Sanctioned map modifications',
        '2/3 allottee consent (Format C)',
        'Amendment filing and approval',
      ],
    },
    {
      icon: Gavel,
      title: 'Complaint Handling',
      description: 'Professional representation and resolution support for RERA complaints, disputes, and adjudication proceedings.',
      details: [
        'Complaint analysis and strategy',
        'Documentation preparation',
        'Hearing representation',
        'Mediation facilitation',
        'Order compliance support',
      ],
    },
    {
      icon: XCircle,
      title: 'De-Registration of Project',
      description: 'Complete support for project withdrawal or cancellation with proper compliance, minimizing legal and financial risks.',
      details: [
        'De-registration assessment',
        'Documentation preparation',
        'Buyer communication management',
        'Authority coordination',
        'Closure compliance',
      ],
    },
    {
      icon: IdentificationCard,
      title: 'Registration of Real Estate Agent',
      description: 'Complete assistance for real estate agents to obtain RERA registration with eligibility verification and ongoing compliance.',
      details: [
        'Eligibility assessment',
        'Document preparation',
        'Online registration filing',
        'Certificate procurement',
        'Renewal management',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-medium mb-6">Our RERA Consultancy Services</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive RERA compliance solutions tailored to your needs. From registration to ongoing compliance, we handle every aspect with expertise and dedication.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Details */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-8"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                      <service.icon size={28} weight="light" className="text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold mb-3">{service.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                    
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm text-primary mb-3">What We Provide:</h3>
                      <ul className="space-y-2">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass rounded-2xl p-12 text-center"
            >
              <h2 className="text-2xl md:text-3xl font-medium mb-4">Ready to Simplify Your RERA Compliance?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let our experts handle your RERA requirements while you focus on building quality projects.
              </p>
              <a href="/contact">
                <button className="neu-button px-8 py-4 text-base font-medium">
                  Get Started Today
                </button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
