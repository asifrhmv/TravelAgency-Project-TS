import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, MapPin, Check, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const tourDetails = {
  title: 'Tropical Paradise - Bali Adventure',
  location: 'Bali, Indonesia',
  duration: '7 Days / 6 Nights',
  price: 899,
  rating: 4.8,
  reviews: 124,
  image: 'https://images.unsplash.com/photo-1702743599501-a821d0b38b66?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600',
    'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=600',
    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600',
  ],
  tags: ['Beach', 'Culture', 'Adventure'],
  itinerary: [
    {
      day: 1,
      title: 'Arrival in Bali',
      description: 'Welcome to paradise! Arrive at Ngurah Rai International Airport where our friendly guide will greet you. Transfer to your beachfront resort in Seminyak. Enjoy a welcome dinner featuring authentic Balinese cuisine.',
      activities: ['Airport pickup', 'Hotel check-in', 'Welcome dinner', 'Beach sunset walk'],
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400',
    },
    {
      day: 2,
      title: 'Ubud Cultural Experience',
      description: 'Discover the cultural heart of Bali. Visit the sacred Monkey Forest, explore traditional rice terraces, and witness a mesmerizing traditional dance performance.',
      activities: ['Tegallalang Rice Terraces', 'Sacred Monkey Forest', 'Traditional dance show', 'Local market visit'],
      image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400',
    },
    {
      day: 3,
      title: 'Temple Tour & Tanah Lot',
      description: 'Explore ancient temples including the iconic Tanah Lot. Learn about Balinese spirituality and enjoy stunning sunset views over the Indian Ocean.',
      activities: ['Tanah Lot Temple', 'Taman Ayun Temple', 'Traditional lunch', 'Sunset photography'],
      image: 'https://images.unsplash.com/photo-1674573112312-9eef29fc6fdf?w=400',
    },
    {
      day: 4,
      title: 'Beach Day & Water Sports',
      description: 'Free day to relax on pristine beaches or enjoy thrilling water sports. Snorkeling, surfing lessons, and parasailing available.',
      activities: ['Beach relaxation', 'Water sports (optional)', 'Beachfront lunch', 'Spa treatment (optional)'],
      image: 'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=400',
    },
    {
      day: 5,
      title: 'Mount Batur Sunrise Trek',
      description: 'Early morning adventure! Trek to the summit of Mount Batur for a breathtaking sunrise view over the volcanic landscape.',
      activities: ['Sunrise trek', 'Breakfast on summit', 'Hot springs visit', 'Coffee plantation tour'],
      image: 'https://images.unsplash.com/photo-1631684181713-e697596d2165?w=400',
    },
    {
      day: 6,
      title: 'Island Hopping',
      description: 'Take a boat to nearby Nusa Penida for crystal-clear waters, dramatic cliffs, and incredible snorkeling spots.',
      activities: ['Boat trip', 'Kelingking Beach', 'Snorkeling', 'Beach picnic'],
      image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400',
    },
    {
      day: 7,
      title: 'Departure',
      description: 'Enjoy a leisurely breakfast before your airport transfer. Take home memories that will last a lifetime!',
      activities: ['Hotel checkout', 'Last-minute shopping', 'Airport transfer', 'Safe travels home'],
      image: 'https://images.unsplash.com/photo-1543716627-839b54c40519?w=400',
    },
  ],
  included: [
    { label: 'Round-trip flights', icon: 'plane' },
    { label: '6 nights accommodation', icon: 'hotel' },
    { label: 'Daily breakfast', icon: 'utensils' },
    { label: 'Expert local guide', icon: 'user' },
    { label: 'All entrance fees', icon: 'ticket' },
    { label: 'Airport transfers', icon: 'car' },
  ],
};

export function ToursPage() {
  const [expandedDay, setExpandedDay] = useState<string>('');
  const [travelers, setTravelers] = useState(2);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Image */}
      <div className="relative h-[50vh] sm:h-[60vh]">
        <img
          src={tourDetails.image}
          alt={tourDetails.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {tourDetails.tags.map((tag) => (
                <Badge key={tag} className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-white mb-3">{tourDetails.title}</h1>
            <div className="flex flex-wrap gap-4 text-white/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{tourDetails.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{tourDetails.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-md"
            >
              <h2 className="mb-4">Tour Overview</h2>
              <p className="text-muted-foreground mb-6">
                Experience the magic of Bali with this comprehensive 7-day adventure. From ancient temples and lush rice terraces to pristine beaches and volcanic sunrises, this tour showcases the very best of the Island of Gods. Perfect for first-time visitors and adventure seekers alike.
              </p>

              {/* What's Included */}
              <h3 className="mb-4">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tourDetails.included.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-jungle)]/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-[var(--color-jungle)]" />
                    </div>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Day by Day Itinerary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-md"
            >
              <h2 className="mb-6">Day-by-Day Itinerary</h2>
              
              <Accordion type="single" collapsible value={expandedDay} onValueChange={setExpandedDay}>
                {tourDetails.itinerary.map((day) => (
                  <AccordionItem key={day.day} value={`day-${day.day}`} className="border-b border-border">
                    <AccordionTrigger className="hover:no-underline py-6">
                      <div className="flex items-start gap-4 text-left w-full">
                        <div className="w-12 h-12 rounded-xl bg-[var(--color-ocean)]/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-[var(--color-ocean)]" style={{ fontWeight: 600 }}>
                            {day.day}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1">{day.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {day.description}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-16 pb-6">
                        <div className="mb-4">
                          <img
                            src={day.image}
                            alt={day.title}
                            className="w-full h-48 object-cover rounded-xl"
                          />
                        </div>
                        <p className="text-muted-foreground mb-4">{day.description}</p>
                        <div>
                          <p className="mb-2" style={{ fontWeight: 500 }}>Activities:</p>
                          <ul className="space-y-2">
                            {day.activities.map((activity, index) => (
                              <li key={index} className="flex items-center gap-2 text-muted-foreground">
                                <Check className="w-4 h-4 text-[var(--color-jungle)] flex-shrink-0" />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* Video Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-md"
            >
              <h3 className="mb-4">Traveler Story</h3>
              <div className="relative aspect-video bg-muted rounded-xl overflow-hidden group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1632812452083-72d3c8abe533?w=800"
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--color-ocean)] ml-1" />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-muted-foreground italic">
                "This trip exceeded all my expectations. The guides were amazing, the activities were perfectly balanced, and I made memories I'll treasure forever!" - Sarah M.
              </p>
            </motion.div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 bg-white rounded-2xl p-6 shadow-lg border-2 border-[var(--color-ocean)]/20"
            >
              <div className="mb-6">
                <p className="text-muted-foreground mb-2">Starting from</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl text-[var(--color-ocean)]" style={{ fontWeight: 700 }}>
                    ${tourDetails.price}
                  </span>
                  <span className="text-muted-foreground mb-1">/person</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <Input
                    id="travelers"
                    type="number"
                    min="1"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="date">Departure Date</Label>
                  <Input
                    id="date"
                    type="date"
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span style={{ fontWeight: 500 }}>${tourDetails.price * travelers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Taxes & Fees</span>
                  <span style={{ fontWeight: 500 }}>$120</span>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span style={{ fontWeight: 600 }}>Total</span>
                  <span className="text-2xl text-[var(--color-ocean)]" style={{ fontWeight: 700 }}>
                    ${tourDetails.price * travelers + 120}
                  </span>
                </div>
              </div>

              <Button className="w-full bg-[var(--color-coral)] hover:bg-[var(--color-coral)]/90 text-white h-12 rounded-xl mb-3">
                Book Now
              </Button>
              <Button variant="outline" className="w-full h-12 rounded-xl">
                Contact Us
              </Button>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-[var(--color-jungle)]" />
                  <span>Free cancellation up to 48 hours</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
