import { useState } from 'react';
import { HeroSection } from './HeroSection';
import { CuratedCollections } from './CuratedCollections';
import { WhyChooseUs } from './WhyChooseUs';
import { InteractiveMap } from './InteractiveMap';
import { TestimonialsSlider } from './TestimonialsSlider';
import { PersonalizationQuiz } from './PersonalizationQuiz';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function HomePage() {
  const [quizOpen, setQuizOpen] = useState(false);

  return (
    <div>
      <HeroSection />
      <CuratedCollections />
      <WhyChooseUs />
      
      {/* Quiz CTA Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[var(--color-ocean)] to-[var(--color-jungle)] rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <Sparkles className="w-16 h-16 mx-auto mb-6 text-[var(--color-sunshine)]" />
              <h2 className="text-white mb-4">Not Sure Where to Go?</h2>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">
                Take our quick personality quiz and let us match you with your dream destination
              </p>
              <Button
                onClick={() => setQuizOpen(true)}
                size="lg"
                className="bg-white text-[var(--color-ocean)] hover:bg-white/90 rounded-full px-8"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Find Your Perfect Trip
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <InteractiveMap />
      <TestimonialsSlider />

      <PersonalizationQuiz open={quizOpen} onOpenChange={setQuizOpen} />
    </div>
  );
}
