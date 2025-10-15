import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Hidden Gems in Italy You Must Visit',
    excerpt: 'Discover the lesser-known treasures of Italy that most tourists miss. From secluded beaches to charming medieval villages.',
    image: 'https://images.unsplash.com/photo-1725806760874-96040618865c?w=800',
    category: 'Destination Guides',
    date: 'March 15, 2025',
    readTime: '8 min read',
    author: 'Sofia Rodriguez',
  },
  {
    id: 2,
    title: 'How to Pack for a Backpacking Trip: The Ultimate Guide',
    excerpt: 'Master the art of minimalist packing with our comprehensive guide. Learn what essentials to bring and what to leave behind.',
    image: 'https://images.unsplash.com/photo-1623497717254-f948736dbc25?w=800',
    category: 'Travel Tips',
    date: 'March 10, 2025',
    readTime: '6 min read',
    author: 'Michael Chen',
  },
  {
    id: 3,
    title: 'Best Time to Visit Southeast Asia: A Month-by-Month Guide',
    excerpt: 'Planning a trip to Southeast Asia? Find out the best times to visit based on weather, festivals, and crowd levels.',
    image: 'https://images.unsplash.com/photo-1674573112312-9eef29fc6fdf?w=800',
    category: 'Travel Planning',
    date: 'March 5, 2025',
    readTime: '10 min read',
    author: 'Emma Watson',
  },
  {
    id: 4,
    title: 'Sustainable Travel: How to Explore Responsibly',
    excerpt: 'Make a positive impact on your travels. Learn eco-friendly practices and how to support local communities.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
    category: 'Sustainable Travel',
    date: 'February 28, 2025',
    readTime: '7 min read',
    author: 'James Wilson',
  },
  {
    id: 5,
    title: 'Safari Adventure: What to Expect on Your First African Safari',
    excerpt: 'Everything you need to know before embarking on the adventure of a lifetime in the African wilderness.',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=800',
    category: 'Adventure',
    date: 'February 20, 2025',
    readTime: '9 min read',
    author: 'Sofia Rodriguez',
  },
  {
    id: 6,
    title: 'Digital Nomad Destinations: Top Cities for Remote Work',
    excerpt: 'Combine work and travel seamlessly. Explore the best cities for digital nomads with great wifi and coworking spaces.',
    image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?w=800',
    category: 'Digital Nomad',
    date: 'February 15, 2025',
    readTime: '8 min read',
    author: 'Michael Chen',
  },
];

const categories = ['All', 'Destination Guides', 'Travel Tips', 'Adventure', 'Sustainable Travel', 'Digital Nomad'];

export function BlogPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-ocean)]/10 to-[var(--color-jungle)]/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-4">Travel Guides & Stories</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert tips, destination guides, and inspiring stories to fuel your wanderlust
            </p>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <div className="border-b border-border bg-white sticky top-16 sm:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 sm:gap-4 overflow-x-auto py-4 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full whitespace-nowrap transition-colors hover:bg-[var(--color-ocean)]/10 text-sm sm:text-base"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Post */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-8 bg-white rounded-3xl overflow-hidden shadow-lg group cursor-pointer"
          >
            <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <Badge className="absolute top-4 left-4 bg-[var(--color-coral)] text-white border-0">
                Featured
              </Badge>
            </div>
            <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
              <Badge variant="secondary" className="w-fit mb-4">
                {blogPosts[0].category}
              </Badge>
              <h2 className="mb-4">{blogPosts[0].title}</h2>
              <p className="text-muted-foreground mb-6 text-lg">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{blogPosts[0].date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{blogPosts[0].readTime}</span>
                </div>
              </div>
              <Button className="w-fit bg-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/90 text-white rounded-full">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-foreground border-0">
                      {post.category}
                    </Badge>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="mb-3 group-hover:text-[var(--color-ocean)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{post.date.split(',')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" className="rounded-full">
              Load More Articles
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-ocean)] to-[var(--color-jungle)] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white mb-4">Stay Inspired</h2>
            <p className="text-white/90 mb-8 text-lg">
              Get travel tips, destination guides, and exclusive deals delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full text-foreground focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button className="bg-white text-[var(--color-ocean)] hover:bg-white/90 rounded-full px-8">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
