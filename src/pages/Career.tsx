import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Users, TrendUp, Heart, GraduationCap } from '@phosphor-icons/react';

const Career = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-medium mb-6">Careers at RERA Simple</h1>
              <p className="text-lg text-muted-foreground">Join our team of RERA experts</p>
            </motion.div>

            <div className="space-y-12">
              <div className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-semibold mb-6">Why Work With Us?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { icon: Users, title: 'Diverse & Inclusive Culture', desc: 'Collaboration, transparency, and mutual respect' },
                    { icon: GraduationCap, title: 'Expert Team', desc: '20+ professionals from CA, legal, architecture backgrounds' },
                    { icon: TrendUp, title: 'Growth-Oriented', desc: 'Focus on professional development and learning' },
                    { icon: Heart, title: 'Work-Life Balance', desc: 'Flexible work arrangements and generous benefits' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <item.icon size={24} weight="light" className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-semibold mb-4">Current Openings</h2>
                <p className="text-muted-foreground mb-6">No open positions at this time. Please check back later or follow us on LinkedIn.</p>
                <a href="mailto:careers@rerasimple.com">
                  <button className="neu-button px-8 py-4">Email Your Resume</button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Career;
