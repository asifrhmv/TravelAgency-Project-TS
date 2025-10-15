import { useState } from 'react';
import { Search, MapPin, Calendar, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion } from 'motion/react';

export function HeroSection() {
  const [destination, setDestination] = useState('');
  const [travelStyle, setTravelStyle] = useState('');

  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Video Background Simulation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-ocean)]/20 via-transparent to-[var(--color-jungle)]/20" />
        <img
          src="https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzYwNTQ1MjAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Hero background"
          className="w-full h-full object-cover animate-[slow-zoom_30s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
            <Sparkles className="w-4 h-4 text-[var(--color-sunshine)]" />
            <span className="text-white">Discover Your Next Adventure</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6" style={{ fontWeight: 700, lineHeight: 1.1 }}>
            Where Do You Want
            <br />
            To <span className="text-[var(--color-sunshine)]">Explore?</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Personalized travel experiences crafted for adventurous souls seeking unique journeys around the globe.
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {/* Destination */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="pl-10 h-12 sm:h-14 border-0 bg-muted/50 rounded-xl"
                />
              </div>

              {/* Travel Dates */}
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <Input
                  type="date"
                  className="pl-10 h-12 sm:h-14 border-0 bg-muted/50 rounded-xl"
                />
              </div>

              {/* Travel Style */}
              <Select value={travelStyle} onValueChange={setTravelStyle}>
                <SelectTrigger className="h-12 sm:h-14 border-0 bg-muted/50 rounded-xl">
                  <SelectValue placeholder="Travel Style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="adventure">Adventure</SelectItem>
                  <SelectItem value="relax">Relax</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="luxury">Luxury</SelectItem>
                  <SelectItem value="budget">Budget</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full sm:w-auto mt-3 sm:mt-4 h-12 sm:h-14 bg-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/90 text-white rounded-xl px-8 sm:px-12">
              <Search className="w-5 h-5 mr-2" />
              Search Adventures
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
