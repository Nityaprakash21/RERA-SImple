import { motion } from 'framer-motion';
import { Target } from '@phosphor-icons/react';

const MissionSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass rounded-2xl p-12 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <div className="flex items-center justify-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Target size={32} weight="light" className="text-white" />
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-medium text-center mb-6">Our Mission</h2>
              
              <div className="space-y-4 text-center max-w-3xl mx-auto">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At RERA Simple, we're committed to transforming real estate compliance from a complex burden into a streamlined, transparent process.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe in protecting homebuyers through rigorous compliance, while empowering developers with expert guidance to navigate complex regulations efficiently.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our mission is to make RERA compliance <span className="text-accent font-medium">simple</span>, <span className="text-accent font-medium">clear</span>, and <span className="text-accent font-medium">trustworthy</span> for everyone in the real estate ecosystem.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Transparency
                  </div>
                  <p className="text-sm text-muted-foreground">In every transaction</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Protection
                  </div>
                  <p className="text-sm text-muted-foreground">For all stakeholders</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Excellence
                  </div>
                  <p className="text-sm text-muted-foreground">In service delivery</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionSection;
