import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const destinations = [
  { id: 1, name: 'Europe', top: '25%', left: '48%', tours: 42, image: 'https://images.unsplash.com/photo-1725806760874-96040618865c?w=400' },
  { id: 2, name: 'Asia', top: '35%', left: '70%', tours: 38, image: 'https://images.unsplash.com/photo-1674573112312-9eef29fc6fdf?w=400' },
  { id: 3, name: 'Africa', top: '50%', left: '52%', tours: 26, image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=400' },
  { id: 4, name: 'Americas', top: '40%', left: '20%', tours: 35, image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?w=400' },
  { id: 5, name: 'Oceania', top: '65%', left: '82%', tours: 18, image: 'https://images.unsplash.com/photo-1702743599501-a821d0b38b66?w=400' },
];

export function InteractiveMap() {
  const [hoveredDestination, setHoveredDestination] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="mb-4">Explore Destinations Worldwide</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hover over continents to discover featured tours and unique experiences
          </p>
        </motion.div>

        <div className="relative w-full max-w-5xl mx-auto">
          {/* Map Container */}
          <div className="relative aspect-[16/9] sm:aspect-[2/1] bg-gradient-to-br from-[var(--color-ocean)]/10 to-[var(--color-jungle)]/10 rounded-3xl overflow-hidden border-2 border-border">
            {/* Simplified World Map SVG */}
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full opacity-20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100,150 Q150,100 250,120 L300,150 L350,140 L400,160 L380,200 L340,220 L300,210 L250,230 L200,210 L150,200 Z"
                fill="currentColor"
                className="text-[var(--color-ocean)]"
              />
              <path
                d="M600,180 Q680,160 750,200 L780,250 L760,300 L700,320 L650,300 L620,260 Z"
                fill="currentColor"
                className="text-[var(--color-jungle)]"
              />
              <path
                d="M450,280 L520,270 L550,320 L530,380 L480,400 L430,380 L420,330 Z"
                fill="currentColor"
                className="text-[var(--color-coral)]"
              />
              <path
                d="M150,220 Q200,200 250,240 L280,300 L250,350 L200,360 L150,340 L130,280 Z"
                fill="currentColor"
                className="text-[var(--color-sunshine)]"
              />
              <path
                d="M820,350 L860,340 L880,380 L870,420 L830,430 L800,400 Z"
                fill="currentColor"
                className="text-[var(--color-ocean)]"
              />
            </svg>

            {/* Interactive Pins */}
            {destinations.map((destination) => (
              <div
                key={destination.id}
                className="absolute"
                style={{ top: destination.top, left: destination.left, transform: 'translate(-50%, -50%)' }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  onMouseEnter={() => setHoveredDestination(destination.id)}
                  onMouseLeave={() => setHoveredDestination(null)}
                  className="relative cursor-pointer"
                >
                  <motion.div
                    animate={{
                      scale: hoveredDestination === destination.id ? 1.3 : 1,
                    }}
                    className="relative"
                  >
                    <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[var(--color-coral)] rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                      <MapPin className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                    </div>
                    
                    {/* Pulse Animation */}
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute inset-0 bg-[var(--color-coral)] rounded-full"
                    />
                  </motion.div>

                  {/* Hover Card */}
                  <AnimatePresence>
                    {hoveredDestination === destination.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute top-full mt-4 left-1/2 -translate-x-1/2 z-10 w-64 pointer-events-none"
                      >
                        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-border">
                          <div className="h-32 overflow-hidden">
                            <img
                              src={destination.image}
                              alt={destination.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="mb-2">{destination.name}</h4>
                            <p className="text-sm text-muted-foreground mb-3">
                              {destination.tours} tours available
                            </p>
                            <Button
                              size="sm"
                              className="w-full bg-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/90 text-white pointer-events-auto"
                            >
                              Explore {destination.name}
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
