import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { EnvelopeSimple, Phone, MapPin } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-medium mb-6">Get In Touch</h1>
              <p className="text-lg text-muted-foreground">Fill the form to know more details about our services</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {[
                    { icon: EnvelopeSimple, text: 'info@rerasimple.com' },
                    { icon: Phone, text: '+91 98765 43210' },
                    { icon: MapPin, text: 'Mumbai, Maharashtra, India' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <item.icon size={20} className="text-primary" />
                      </div>
                      <span className="text-muted-foreground">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <form className="space-y-4">
                  <Input placeholder="Your Name" className="bg-background/50" />
                  <Input type="email" placeholder="Email Address" className="bg-background/50" />
                  <Input placeholder="Phone Number" className="bg-background/50" />
                  <Input placeholder="Organization / Developer / Buyer" className="bg-background/50" />
                  <Textarea placeholder="Your Message" rows={4} className="bg-background/50" />
                  <Button className="neu-button w-full">Send Message</Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
