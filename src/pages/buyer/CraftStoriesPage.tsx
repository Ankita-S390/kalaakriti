import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, BookOpen } from 'lucide-react';

export const CraftStoriesPage: React.FC = () => {
  const stories = [
    {
      title: "The Friction & Faith of Channapatna Wood Lacquering",
      craft: "Channapatna Lacquerware",
      region: "Karnataka",
      excerpt: "Why the non-toxic toys of Ramanagara are turned on high-speed wooden lathes and buffed exclusively with dry palm leaves and organic turmeric.",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800",
      link: "/explore?craft=Channapatna+Lacquerware"
    },
    {
      title: "Clay-Free Alchemy: The Secret Formula of Jaipur Blue Pottery",
      craft: "Jaipur Blue Pottery",
      region: "Rajasthan",
      excerpt: "Unlike ordinary pottery, Jaipur’s luminous vessels use zero clay. Discover how quartz stone powder and Persian cobalt oxides fuse into glass-like brilliance.",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
      link: "/explore?craft=Jaipur+Blue+Pottery"
    },
    {
      title: "140 Hours, One Needle: The Sozni Pashmina Legacy of Kashmir",
      craft: "Kashmiri Handloom Pashmina",
      region: "Kashmir",
      excerpt: "High in the Changthang desert, nomadic goats brave -40°C winters. Here is how their ethereal underfleece becomes warmth worthy of royalty.",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800",
      link: "/explore?craft=Kashmiri+Handloom+Pashmina"
    },
    {
      title: "4,000 Years Untouched: The Lost-Wax Metalcraft of Bastar",
      craft: "Bastar Dhokra Metalcraft",
      region: "Chhattisgarh",
      excerpt: "From Mohenjo-Daro’s Dancing Girl to the forests of Kondagaon, the Ghadwa tribal smiths destroy every clay mould to birth a single bronze creation.",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
      link: "/explore?craft=Bastar+Dhokra+Metalcraft"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
          The Kalaakriti Journal
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
          Beyond the Craft, Lies a Story
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          Deep dives into India's living craft sanctuaries, the indigenous materials that define them, and the families who kept these arts alive against industrialization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stories.map((story, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl overflow-hidden border border-parchment-200 shadow-sm hover:shadow-xl transition-all group flex flex-col"
          >
            <div className="relative aspect-16/9 overflow-hidden bg-parchment-100">
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-charcoal/80 text-parchment-100 backdrop-blur-xs">
                {story.region}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
                  {story.craft}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mt-1 group-hover:text-terracotta-700 transition-colors">
                  {story.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-muted mt-2 leading-relaxed">
                  {story.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-parchment-100 flex items-center justify-between">
                <span className="text-xs text-charcoal-muted">{story.readTime}</span>
                <Link
                  to={story.link}
                  className="text-xs font-semibold text-terracotta-700 group-hover:text-terracotta-800 flex items-center gap-1"
                >
                  <span>Explore Associated Creations</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};