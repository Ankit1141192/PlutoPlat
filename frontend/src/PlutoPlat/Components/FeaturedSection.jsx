import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { usePropertyStore } from '../../context/PropertyContext';

const TABS = ['All', 'Villas', 'Homes', 'Apartments', 'Plots'];
const PER_PAGE = 4;

const matchesCategoryTab = (property, tab) => {
  if (tab === 'All') return true;
  const pType = String(property.type || property.propertyType || '').toLowerCase().trim();
  const key = tab.toLowerCase();
  if (key === 'villas') return pType === 'villas' || pType === 'villa';
  if (key === 'homes') return pType === 'homes' || pType === 'home' || pType === 'house' || pType === 'bungalow';
  if (key === 'apartments') return pType === 'apartments' || pType === 'apartment' || pType === 'penthouses' || pType === 'penthouse';
  if (key === 'plots') return pType === 'plots' || pType === 'plot' || pType === 'land';
  return pType.includes(key) || key.includes(pType);
};

const isPublishedProperty = (property) => {
  if (!property) return false;
  if (property.status) {
    const s = String(property.status).toLowerCase();
    return s === 'active' || s === 'approved';
  }
  return property.verified !== false;
};

const FeaturedSection = () => {
  const { properties } = usePropertyStore();
  const [tab, setTab] = useState('All');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    return (properties || [])
      .filter((p) => isPublishedProperty(p) && matchesCategoryTab(p, tab))
      .sort((a, b) => ((b.featured || b.isFeatured) ? 1 : 0) - ((a.featured || a.isFeatured) ? 1 : 0));
  }, [properties, tab]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const safePage = Math.min(page, Math.max(totalPages - 1, 0));
  const visible = filtered.slice(safePage * PER_PAGE, safePage * PER_PAGE + PER_PAGE);

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(Math.max(totalPages - 1, 0), p + 1));

  // Reset page when tab changes
  const handleTab = (t) => {
    setTab(t);
    setPage(0);
  };

  return (
    <section className="py-8 sm:py-16 md:py-24 px-3 sm:px-6 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto">

        {/* ── Header row ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6 mb-4 sm:mb-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#B49A70] mb-1.5"
            >
              <Sparkles size={12} className="sm:w-[13px] sm:h-[13px]" />
              Curated Collection
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.07 }}
              className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#1C201C] font-normal leading-tight"
            >
              Featured Properties
            </motion.h2>
          </div>

          {/* Tab pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-1.5 sm:gap-2"
          >
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => handleTab(t)}
                className={`px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  tab === t
                    ? 'bg-[#1C201C] text-[#EBE7DF]'
                    : 'bg-white text-[#6E6D66] border border-[#DDD8CE] hover:border-[#B49A70] hover:text-[#1C201C]'
                }`}
              >
                {t === 'All' ? 'All' : t}
              </button>
            ))}
          </motion.div>
        </div>

        {/* ── Card grid ── */}
        {visible.length === 0 ? (
          <div className="bg-white border border-[#DDD8CE] rounded-2xl p-8 text-center text-xs sm:text-sm text-[#6E6D66]">
            No published properties available in this category yet.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${tab}-${safePage}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5"
            >
              {visible.map((property) => (
                <PropertyCard key={property._id || property.id} property={property} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── Footer: pagination + CTA ── */}
        <div className="mt-5 sm:mt-10 flex items-center justify-between">
          {/* Pagination */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              disabled={safePage === 0}
              aria-label="Previous"
              className="w-10 h-10 rounded-full border border-[#DDD8CE] bg-white flex items-center justify-center text-[#1C201C] hover:bg-[#1C201C] hover:text-white hover:border-[#1C201C] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs text-[#6E6D66] font-medium tabular-nums">
              {safePage + 1} / {Math.max(totalPages, 1)}
            </span>
            <button
              onClick={next}
              disabled={safePage >= totalPages - 1}
              aria-label="Next"
              className="w-10 h-10 rounded-full border border-[#DDD8CE] bg-white flex items-center justify-center text-[#1C201C] hover:bg-[#1C201C] hover:text-white hover:border-[#1C201C] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* View all CTA */}
          <Link
            to="/properties"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1C201C] hover:text-[#B49A70] transition-colors duration-200"
          >
            View all properties
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedSection;
