import { motion } from 'motion/react';
import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const categories = ["All", "Residential", "Commercial", "Installations", "Repairs"];

const projects = [
  {
    id: 1,
    title: "Modern Bathroom Setup",
    category: "Installations",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    desc: "Full plumbing installation for a luxury bathroom in Emene."
  },
  {
    id: 2,
    title: "Kitchen Pipe Overhaul",
    category: "Repairs",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
    desc: "Complete replacement of old corroded pipes in a residential kitchen."
  },
  {
    id: 3,
    title: "Commercial Water System",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800",
    desc: "Large scale water distribution system for a local office complex."
  },
  {
    id: 4,
    title: "Water Heater Installation",
    category: "Installations",
    image: "https://images.unsplash.com/photo-1585129018330-580792167d4e?auto=format&fit=crop&q=80&w=800",
    desc: "Energy efficient water heater setup for a family home."
  },
  {
    id: 5,
    title: "Emergency Pipe Fix",
    category: "Repairs",
    image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=800",
    desc: "Rapid response to a burst main line during late hours."
  },
  {
    id: 6,
    title: "New Estate Plumbing",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800",
    desc: "Plumbing infrastructure for a new residential estate development."
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<null | typeof projects[0]>(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Our Work Gallery
          </motion.h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Take a look at some of our recently completed projects across Emene and Enugu.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white border-b border-slate-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => setSelectedImage(project)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-white font-bold text-xl">{project.title}</h3>
                    </div>
                    <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-5xl w-full bg-white rounded-[40px] overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-slate-900/10 hover:bg-slate-900/20 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6 text-slate-900" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-square lg:aspect-auto">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12 flex flex-col justify-center">
                <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">
                  {selectedImage.category}
                </span>
                <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                  {selectedImage.title}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {selectedImage.desc}
                </p>
                <div className="space-y-4 pt-8 border-t border-slate-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Location:</span>
                    <span className="font-bold text-slate-900">Emene, Enugu</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Status:</span>
                    <span className="font-bold text-green-600">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
