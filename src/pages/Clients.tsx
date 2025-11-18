import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Star } from '@phosphor-icons/react';

const Clients = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-medium mb-6">Our Trusted Clients</h1>
              <p className="text-lg text-muted-foreground">Working with India's leading real estate developers</p>
            </motion.div>
            
            <div className="glass rounded-2xl p-12 mb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="w-32 h-20 rounded-lg bg-muted/50 flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">Client Logo</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Clients;
