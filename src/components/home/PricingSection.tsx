import { motion } from 'framer-motion';
import { Check, Star } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const PricingSection = () => {
  const plans = [
    {
      name: 'Free',
      description: 'Perfect for initial consultation',
      features: [
        'Initial RERA consultation',
        'Document checklist',
        'Basic compliance guidance',
        'Email support',
      ],
    },
    {
      name: 'Pro',
      description: 'Recommended for most developers',
      recommended: true,
      features: [
        'Complete project registration',
        'Quarterly compliance management',
        'Document preparation & filing',
        'Dedicated account manager',
        'Priority support (24/48 hrs)',
        'Compliance tracking dashboard',
        'Legal advisory support',
      ],
    },
    {
      name: 'Enterprise',
      description: 'For large-scale developers',
      features: [
        'Everything in Pro',
        'Multi-project management',
        'Dedicated RERA team',
        'On-site consultation',
        'Custom compliance solutions',
        'Retainer arrangement',
        'Extension & correction support',
        'Dispute resolution assistance',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Pricing Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible plans designed to match your project needs and scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative"
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="glass px-4 py-1.5 rounded-full flex items-center space-x-1">
                    <Star size={14} weight="fill" className="text-accent" />
                    <span className="text-xs font-medium text-accent">Recommended</span>
                  </div>
                </div>
              )}
              
              <Card className={`glass p-8 h-full ${plan.recommended ? 'ring-2 ring-primary/50' : ''}`}>
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check size={20} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="block mt-auto">
                  <Button 
                    className={`w-full ${plan.recommended ? 'neu-button' : ''}`}
                    variant={plan.recommended ? 'default' : 'outline'}
                  >
                    {plan.name === 'Free' ? 'Get Started Free' : 'Talk to Our Team'}
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
