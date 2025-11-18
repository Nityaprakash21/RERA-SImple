import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const FaqSection = () => {
  const faqs = [
    {
      question: 'How long does it take to get RERA Registration?',
      answer: 'Typically 30 days from complete application submission. However, with proper documentation prepared in advance, the process can be completed in 15-20 days.',
    },
    {
      question: 'Is RERA registration mandatory for all real estate projects?',
      answer: 'RERA registration is mandatory for all projects with plot area greater than 500 sq.m or more than 8 apartments, except for renovations and completed projects with CC/OC before May 1, 2017.',
    },
    {
      question: 'What happens if a developer doesn\'t register under RERA?',
      answer: 'Non-registration can lead to penalties up to 10% of project cost, imprisonment up to 3 years, and inability to advertise or sell the project. Additionally, buyers can file complaints and seek refunds.',
    },
    {
      question: 'Can RERA registration be cancelled or revoked?',
      answer: 'Yes, RERA registration can be revoked for violations such as providing false information, non-compliance with regulations, or failing to complete the project within the extended timeline.',
    },
    {
      question: 'How can real estate agents register under RERA?',
      answer: 'Real estate agents must apply online on the state RERA portal with documents including PAN, address proof, educational qualifications, and professional experience. Registration is valid for 5 years.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Quick answers to common RERA compliance questions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass rounded-2xl p-8 mb-8"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/50">
                <AccordionTrigger className="text-left hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center"
        >
          <Link to="/faq">
            <Button size="lg" variant="outline" className="glass px-8">
              View All FAQs
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
