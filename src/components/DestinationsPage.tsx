import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, MapPin, Users, Star } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const destinations = [
  {
    id: 1,
    name: 'Santorini, Greece',
    country: 'Greece',
    continent: 'Europe',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
    tours: 12,
    rating: 4.9,
    style: ['Romantic', 'Cultural'],
    price: 'From $1,999',
  },
  {
    id: 2,
    name: 'Bali, Indonesia',
    country: 'Indonesia',
    continent: 'Asia',
    image: 'https://images.unsplash.com/photo-1702743599501-a821d0b38b66?w=800',
    tours: 18,
    rating: 4.8,
    style: ['Beach', 'Adventure'],
    price: 'From $899',
  },
  {
    id: 3,
    name: 'Swiss Alps',
    country: 'Switzerland',
    continent: 'Europe',
    image: 'https://images.unsplash.com/photo-1631684181713-e697596d2165?w=800',
    tours: 15,
    rating: 4.9,
    style: ['Adventure', 'Nature'],
    price: 'From $2,499',
  },
  {
    id: 4,
    name: 'Tokyo, Japan',
    country: 'Japan',
    continent: 'Asia',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800',
    tours: 20,
    rating: 4.9,
    style: ['Cultural', 'City'],
    price: 'From $1,699',
  },
  {
    id: 5,
    name: 'Serengeti, Tanzania',
    country: 'Tanzania',
    continent: 'Africa',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=800',
    tours: 8,
    rating: 5.0,
    style: ['Adventure', 'Wildlife'],
    price: 'From $3,299',
  },
  {
    id: 6,
    name: 'Iceland',
    country: 'Iceland',
    continent: 'Europe',
    image: 'https://images.unsplash.com/photo-1644659513503-abcbf75b4521?w=800',
    tours: 10,
    rating: 4.8,
    style: ['Adventure', 'Nature'],
    price: 'From $2,199',
  },
];

export function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesContinent = selectedContinent === 'all' || dest.continent === selectedContinent;
    const matchesStyle = selectedStyle === 'all' || dest.style.some(s => s.toLowerCase() === selectedStyle.toLowerCase());
    
    return matchesSearch && matchesContinent && matchesStyle;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-ocean)]/10 to-[var(--color-jungle)]/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="mb-4">Explore Destinations</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover amazing places around the world and start planning your next adventure
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>

              <Select value={selectedContinent} onValueChange={setSelectedContinent}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Continent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Continents</SelectItem>
                  <SelectItem value="Europe">Europe</SelectItem>
                  <SelectItem value="Asia">Asia</SelectItem>
                  <SelectItem value="Africa">Africa</SelectItem>
                  <SelectItem value="Americas">Americas</SelectItem>
                  <SelectItem value="Oceania">Oceania</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Travel Style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  <SelectItem value="adventure">Adventure</SelectItem>
                  <SelectItem value="beach">Beach</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="romantic">Romantic</SelectItem>
                  <SelectItem value="nature">Nature</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-muted-foreground">
              Showing {filteredDestinations.length} destinations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white mb-1">{destination.name}</h3>
                      <div className="flex items-center gap-1 text-white/90">
                        <MapPin className="w-4 h-4" />
                        <span>{destination.country}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[var(--color-sunshine)] text-[var(--color-sunshine)]" />
                        <span>{destination.rating}</span>
                      </div>
                      <span className="text-muted-foreground">•</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{destination.tours} tours</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {destination.style.map((style) => (
                        <Badge key={style} variant="secondary" className="rounded-full">
                          {style}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-ocean)]" style={{ fontWeight: 600 }}>
                        {destination.price}
                      </span>
                      <Button className="bg-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/90 text-white rounded-full">
                        Explore
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
