import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl md:text-5xl font-medium mb-12 text-center">About RERA Simple</h1>
              
              <div className="glass rounded-2xl p-8 mb-8">
                <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  RERA Simple is India's leading RERA consultancy firm, dedicated to simplifying real estate compliance across the nation. With a team of 20+ experts from diverse backgrounds including chartered accountancy, legal, architecture, and engineering, we bring comprehensive expertise to every project.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Since our inception, we've successfully handled 350+ project registrations and maintained 315+ projects on retainer—the highest retention rate (90%) by any RERA advisory firm in India.
                </p>
              </div>

              <div className="glass rounded-2xl p-8 mb-8">
                <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To transform RERA compliance from a regulatory burden into a competitive advantage through transparency, expertise, and unwavering commitment to both developers and homebuyers.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-semibold mb-6">Our Values</h2>
                <ul className="space-y-4">
                  {['Integrity & Transparency', 'Client-Centric Excellence', 'Continuous Innovation', 'Ethical Practice'].map((value, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-muted-foreground">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
