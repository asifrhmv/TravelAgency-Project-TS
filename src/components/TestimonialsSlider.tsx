import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1632812452083-72d3c8abe533?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwNTUxMzgxfDA&ixlib=rb-4.1.0&q=80&w=400',
    text: 'The trip to Bali was absolutely magical! Every detail was perfectly planned, and the local guides were incredibly knowledgeable. This was truly the vacation of a lifetime.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Safari, Tanzania',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    text: 'An unforgettable safari experience! The team went above and beyond to ensure we saw the Big Five. The accommodations were luxurious and the entire journey was seamless.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    location: 'Greek Islands',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    text: 'Island hopping in Greece was a dream come true. The personalized itinerary allowed us to experience both popular spots and hidden gems. Highly recommend!',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Thompson',
    location: 'Iceland Adventure',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    text: 'The Northern Lights tour exceeded all expectations. Professional guides, perfect timing, and memories that will last forever. Thank you for an incredible adventure!',
    rating: 5,
  },
];

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-ocean)] to-[var(--color-jungle)] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="mb-4 text-white">What Our Travelers Say</h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            Real stories from real adventurers who've experienced the journey of a lifetime
          </p>
        </motion.div>

        <div className="relative">
          {/* Testimonial Cards */}
          <div className="relative h-[400px] sm:h-[350px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute w-full"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/20 max-w-3xl mx-auto">
                  <Quote className="w-12 h-12 sm:w-16 sm:h-16 text-[var(--color-sunshine)] mb-6" />
                  
                  <p className="text-lg sm:text-xl mb-8 leading-relaxed">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-4 border-white/30">
                      <img
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white mb-1">{testimonials[currentIndex].name}</h4>
                      <p className="text-white/80 text-sm mb-2">{testimonials[currentIndex].location}</p>
                      <div className="flex gap-1">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[var(--color-sunshine)] text-[var(--color-sunshine)]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(-1)}
              className="rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white w-12 h-12"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-white w-8'
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(1)}
              className="rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white w-12 h-12"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
