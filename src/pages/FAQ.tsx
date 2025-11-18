import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqCategories = [
    {
      category: 'Registration & Compliance',
      questions: [
        {
          q: 'How long does it take to get RERA Registration?',
          a: 'Typically 30 days from complete application submission. With proper documentation prepared in advance, the process can be completed in 15-20 days. Timeline depends on document readiness, state authority response, and any queries raised.',
        },
        {
          q: 'Is RERA registration mandatory for all real estate projects?',
          a: 'RERA registration is mandatory for all projects with plot area greater than 500 sq.m or more than 8 apartments. Exemptions include: small projects (< 500 sq.m or ≤ 8 units), renovation without new sales, and projects with CC/OC before May 1, 2017.',
        },
        {
          q: 'What is the validity of RERA registration?',
          a: 'RERA registration is valid until the project completion date mentioned in the registration. Developers must complete the project within this timeline or apply for extension. Registration can be renewed or extended based on genuine requirements.',
        },
        {
          q: 'What happens if a developer doesn\'t register under RERA?',
          a: 'Non-registration leads to severe penalties: fine up to 10% of project cost, imprisonment up to 3 years, inability to advertise or sell, buyer complaints leading to refunds, and banking/financial restrictions.',
        },
      ],
    },
    {
      category: 'Project Modifications',
      questions: [
        {
          q: 'Can a project be modified after RERA registration?',
          a: 'Yes, but requires 2/3 allottee consent (by value and number) for major changes like sanctioned plans, carpet area, common areas, amenities, and parking. Minor changes may not require consent. Must be updated on RERA portal with proper documentation.',
        },
        {
          q: 'Can project details be updated after registration?',
          a: 'Yes, project details must be updated quarterly. Certain corrections require formal correction module filing. Major modifications need allottee consent. All updates must be made through the RERA portal within specified timelines.',
        },
        {
          q: 'Process for project extension under RERA?',
          a: '1-year extension under Section 6 requires application before expiry. Extension with allottee consent (Section 7) requires Format B from majority. Extension without consent needs strong justification and force majeure evidence. Documentation and proper filing essential.',
        },
      ],
    },
    {
      category: 'Buyer Rights & Protection',
      questions: [
        {
          q: 'Can a buyer file a complaint under RERA?',
          a: 'Yes, buyers can file complaints for possession delays, defective construction, overcharging, false advertising, agreement violations, and refund disputes. Filing is online through state RERA portal with nominal fee. Resolution typically within 60-90 days.',
        },
        {
          q: 'What is the role of RERA in protecting homebuyers?',
          a: 'RERA protects buyers through: mandatory project registration, carpet area-based sales, 70% fund escrow, timely possession requirements, defect liability (5 years), fair sale agreements, fast-track complaint resolution, and strict penalties on developers.',
        },
        {
          q: 'Can a buyer withdraw from a project under RERA?',
          a: 'Yes, buyers can withdraw and seek refund for possession delays, project non-compliance, developer violations, or false promises. Buyer entitled to full refund plus 10% annual interest. Developer cannot impose cancellation charges in such cases.',
        },
        {
          q: 'How RERA ensures timely delivery?',
          a: 'RERA ensures timely delivery through: committed completion dates in registration, mandatory quarterly progress updates, automatic interest on delays (10% annually), buyer\'s right to seek refund, penalties on developers, and strict enforcement mechanisms.',
        },
      ],
    },
    {
      category: 'Real Estate Agents',
      questions: [
        {
          q: 'How can real estate agents register under RERA?',
          a: 'Agents must apply online on state RERA portal with: PAN card, address proof, educational qualifications, professional experience documents, and registration fee. Registration valid for 5 years. Must comply with regulations and maintain transparency.',
        },
        {
          q: 'Role of a RERA-registered agent?',
          a: 'Registered agents must: deal only with RERA-registered projects, provide accurate information to buyers, maintain transaction records, not misrepresent projects, disclose registration number in ads, and comply with code of conduct. Violations can lead to de-registration.',
        },
      ],
    },
    {
      category: 'Technical & Legal',
      questions: [
        {
          q: 'What is Commencement Certificate (CC) Verification in RERA?',
          a: 'CC is mandatory for RERA registration. RERA verifies CC authenticity with issuing authority. CC must be valid and in promoter\'s name. Projects must commence within CC validity. CC copy uploaded on RERA portal is publicly available.',
        },
        {
          q: 'Difference between Commencement Certificate (CC) and Occupancy Certificate (OC)?',
          a: 'CC: Permission to START construction, required before RERA registration. OC: Certification that construction is COMPLETE and fit for occupation, required before giving possession. Giving possession without OC is illegal.',
        },
        {
          q: 'Can a developer advertise a project before RERA registration?',
          a: 'No, advertising unregistered projects is prohibited and punishable. All advertisements must display RERA registration number prominently. Violations lead to penalties up to ₹10 lakhs or 5% project cost. Must register before any marketing.',
        },
        {
          q: 'Fee for RERA registration?',
          a: 'Fees vary by state and project size. Maharashtra: approx. ₹5-10 per sq.m of plot area. Example: 10,000 sq.m project = ₹50,000-₹1,00,000. Additional annual maintenance fees apply. Check state RERA portal for exact fees.',
        },
      ],
    },
    {
      category: 'Disputes & Resolution',
      questions: [
        {
          q: 'Process for filing a complaint under RERA?',
          a: 'Step 1: Gather documents (agreement, receipts, correspondence). Step 2: Register on state RERA portal. Step 3: Fill online complaint form with details and evidence. Step 4: Pay filing fee. Step 5: Submit electronically. Step 6: Attend hearings. Order within 60-90 days.',
        },
        {
          q: 'Grievance redressal mechanism under RERA?',
          a: 'Three-tier system: (1) RERA Authority - first forum, 60-90 day resolution, (2) RERA Appellate Tribunal - appeals within 60 days of order, (3) High Court - substantial legal questions only. Fast-track compared to civil courts.',
        },
        {
          q: 'Can RERA registration be cancelled or revoked?',
          a: 'Yes, for violations like: false information provided, non-compliance with regulations, failure to complete project, continuous violations despite warnings, and non-payment of penalties. Cancellation is serious and affects all stakeholders.',
        },
        {
          q: 'Can a project be de-registered under RERA?',
          a: 'Yes, promoter can apply for de-registration for project withdrawal, cancellation, or completion. Requires proper documentation, buyer refund arrangements, authority approval, and closure compliance. Process ensures buyer protection.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-medium mb-6">Frequently Asked Questions</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive answers to all your RERA compliance questions
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl space-y-12">
            {faqCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              >
                <h2 className="text-2xl font-semibold mb-6 text-primary">{category.category}</h2>
                <div className="glass rounded-2xl p-6">
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((item, index) => (
                      <AccordionItem key={index} value={`${catIndex}-${index}`} className="border-b border-border/50">
                        <AccordionTrigger className="text-left hover:text-primary transition-colors">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
