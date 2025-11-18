import { motion } from 'framer-motion';
import { Star, Quotes } from '@phosphor-icons/react';
import { Card } from '@/components/ui/card';

const ClientsSection = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'Skyline Developers',
      quote: 'RERA Simple handled our complex project registration seamlessly. Their expertise saved us from potential penalties.',
      result: 'Registration completed in 15 days',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      company: 'Urban Estates',
      quote: 'Outstanding quarterly compliance management. They\'ve been handling our 8 projects for 2 years with zero issues.',
      result: '100% on-time submissions',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      company: 'Green Homes',
      quote: 'Their project extension support was exceptional. Managed to get extension approved with proper documentation.',
      result: '12-month extension approved',
      rating: 5,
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
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Trusted by Industry Leaders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our clients say about working with RERA Simple
          </p>
        </motion.div>

        {/* Client Logos Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-32 h-16 rounded-lg bg-muted/50 flex items-center justify-center">
                <span className="text-xs text-muted-foreground">Client Logo {i}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="glass p-6 h-full relative">
                <Quotes size={32} weight="fill" className="absolute top-4 right-4 text-primary/20" />
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} weight="fill" className="text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{testimonial.quote}</p>
                <div className="mt-auto pt-4 border-t border-border">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                  <div className="text-xs text-accent font-medium mt-2">{testimonial.result}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
