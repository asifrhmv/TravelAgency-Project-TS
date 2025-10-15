import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Mountain, Palmtree, Building2, Heart, Zap, Coffee, ChevronRight, ChevronLeft } from 'lucide-react';

interface QuizProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const questions = [
  {
    id: 1,
    question: 'What kind of scenery calls to you?',
    options: [
      { label: 'Beaches & Islands', icon: Palmtree, value: 'beach' },
      { label: 'Mountains & Nature', icon: Mountain, value: 'mountain' },
      { label: 'Cities & Culture', icon: Building2, value: 'city' },
    ],
  },
  {
    id: 2,
    question: 'How do you prefer to spend your vacation?',
    options: [
      { label: 'Relaxing & Unwinding', icon: Coffee, value: 'relax' },
      { label: 'Active & Adventurous', icon: Zap, value: 'active' },
      { label: 'Romantic Getaway', icon: Heart, value: 'romantic' },
    ],
  },
];

const recommendations = {
  beach_relax: { title: 'Tropical Paradise', destination: 'Maldives', price: '$2,499' },
  beach_active: { title: 'Adventure Coast', destination: 'Thailand', price: '$1,299' },
  beach_romantic: { title: 'Honeymoon Special', destination: 'Santorini', price: '$2,899' },
  mountain_relax: { title: 'Alpine Retreat', destination: 'Switzerland', price: '$2,199' },
  mountain_active: { title: 'Hiking Expedition', destination: 'Nepal', price: '$1,599' },
  mountain_romantic: { title: 'Mountain Romance', destination: 'New Zealand', price: '$2,699' },
  city_relax: { title: 'Cultural Escape', destination: 'Kyoto', price: '$1,799' },
  city_active: { title: 'City Explorer', destination: 'Barcelona', price: '$1,399' },
  city_romantic: { title: 'European Romance', destination: 'Paris', price: '$2,299' },
};

export function PersonalizationQuiz({ open, onOpenChange }: QuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
    
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const getRecommendation = () => {
    const key = `${answers[1]}_${answers[2]}` as keyof typeof recommendations;
    return recommendations[key] || recommendations.beach_relax;
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(reset, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        {!showResults ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[var(--color-sunshine)]" />
                Find Your Perfect Trip
              </DialogTitle>
            </DialogHeader>

            <div className="py-6">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex gap-2 mb-2">
                  {questions.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        index <= currentStep ? 'bg-[var(--color-ocean)]' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Question {currentStep + 1} of {questions.length}
                </p>
              </div>

              {/* Questions */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="mb-6">{questions[currentStep].question}</h3>
                  <div className="grid gap-4">
                    {questions[currentStep].options.map((option) => {
                      const Icon = option.icon;
                      const isSelected = answers[questions[currentStep].id] === option.value;
                      
                      return (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                          className={`flex items-center gap-4 p-6 rounded-xl border-2 transition-all hover:scale-[1.02] ${
                            isSelected
                              ? 'border-[var(--color-ocean)] bg-[var(--color-ocean)]/5'
                              : 'border-border hover:border-[var(--color-ocean)]/50'
                          }`}
                        >
                          <div
                            className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-[var(--color-ocean)] text-white'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            <Icon className="w-7 h-7" />
                          </div>
                          <span className={isSelected ? 'text-[var(--color-ocean)]' : ''} style={{ fontWeight: 500 }}>
                            {option.label}
                          </span>
                          {isSelected && (
                            <ChevronRight className="w-5 h-5 ml-auto text-[var(--color-ocean)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              {currentStep > 0 && (
                <Button
                  variant="ghost"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="mt-6"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous Question
                </Button>
              )}
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-ocean)] to-[var(--color-jungle)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="mb-2">Your Perfect Match!</h3>
              <p className="text-muted-foreground mb-8">Based on your preferences, we recommend:</p>

              <div className="bg-gradient-to-br from-[var(--color-ocean)]/10 to-[var(--color-jungle)]/10 rounded-2xl p-8 mb-8">
                <h2 className="mb-2">{getRecommendation().title}</h2>
                <p className="text-muted-foreground mb-4">{getRecommendation().destination}</p>
                <p className="text-3xl text-[var(--color-ocean)]" style={{ fontWeight: 700 }}>
                  From {getRecommendation().price}
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={reset} className="flex-1">
                  Retake Quiz
                </Button>
                <Button className="flex-1 bg-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/90 text-white">
                  View Details
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
