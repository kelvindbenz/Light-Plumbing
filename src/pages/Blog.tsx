import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  {
    id: 1,
    title: "5 Signs You Need to Replace Your Water Heater",
    excerpt: "Is your water heater making strange noises or delivering rusty water? Learn the warning signs before it's too late.",
    date: "March 10, 2026",
    author: "Light Plumbing",
    image: "https://images.unsplash.com/photo-1585129018330-580792167d4e?auto=format&fit=crop&q=80&w=800",
    category: "Maintenance"
  },
  {
    id: 2,
    title: "The Importance of Regular Drain Cleaning",
    excerpt: "Prevent major blockages and bad odors by following these simple drain maintenance tips for your kitchen and bathroom.",
    date: "March 05, 2026",
    author: "Light Plumbing",
    image: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800",
    category: "Tips"
  },
  {
    id: 3,
    title: "Plumbing Checklist for New Homeowners",
    excerpt: "Just moved into a new house in Enugu? Here's a comprehensive plumbing checklist to ensure everything is in order.",
    date: "February 28, 2026",
    author: "Light Plumbing",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    category: "Guides"
  }
];

export default function Blog() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight"
              >
                Plumbing Insights
              </motion.h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Expert tips, maintenance guides, and the latest news from the world of plumbing.
              </p>
            </div>
            <div className="w-full md:w-96 relative">
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[16/10] rounded-[32px] overflow-hidden mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                      <User className="w-4 h-4 text-slate-400" />
                    </div>
                    {post.author}
                  </div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center gap-2">
            <button className="w-12 h-12 rounded-xl bg-blue-600 text-white font-bold">1</button>
            <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-600 font-bold hover:bg-slate-100 transition-colors">2</button>
            <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-600 font-bold hover:bg-slate-100 transition-colors">3</button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Stay Updated</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Subscribe to our newsletter for the latest plumbing tips and exclusive offers delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all"
            />
            <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
