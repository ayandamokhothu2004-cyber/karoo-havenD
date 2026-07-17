import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bed, Users, Maximize, Star, CalendarRange, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { ROOMS_DATA } from '../data';
import { Room } from '../types';

interface RoomsProps {
  onBookClick: (roomId: string) => void;
}

function RoomCard({ room, onBookClick, index }: { key?: string; room: Room; onBookClick: (roomId: string) => void; index: number }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const images = [room.image, ...room.secondaryImages];

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(47,93,80,0.14)] border border-[#C9A66B]/15 flex flex-col h-full transform transition-all duration-500 hover:-translate-y-2 relative"
    >
      {/* 5-Star Luxury Badge */}
      <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm text-brand-dark px-3 py-1 rounded-full text-[9px] tracking-widest font-semibold flex items-center gap-1.5 shadow-md border border-brand-gold/25">
        <Star className="w-2.5 h-2.5 fill-[#C9A66B] text-[#C9A66B]" />
        <span>PREMIUM SANCTUARY</span>
      </div>

      {/* Image Gallery Container */}
      <div className="relative overflow-hidden aspect-[16/10] w-full bg-[#FBF9F6]">
        {/* Animated Slide for Room Images */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImgIndex}
            src={images[activeImgIndex]}
            alt={`${room.name} view ${activeImgIndex + 1}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Dark subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />

        {/* Carousel Arrows */}
        <button
          onClick={handlePrevImage}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-brand-dark flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Previous room photo"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={handleNextImage}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-brand-dark flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Next room photo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIndex(idx);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                activeImgIndex === idx ? 'bg-[#C9A66B] w-3.5' : 'bg-white/60'
              }`}
              aria-label={`View photo ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Card Content body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-semibold tracking-widest text-[#C9A66B] uppercase">
              {room.size} sanctuary
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
              <span className="font-semibold text-brand-dark">{room.rating}</span>
              <span className="text-slate-400 font-light">({room.id === 'karoo-oasis' ? '48' : room.id === 'lavender-cottage' ? '32' : '19'} reviews)</span>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#2F5D50] group-hover:text-brand-green-light transition-colors leading-tight">
            {room.name}
          </h3>

          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-light font-sans line-clamp-3">
            {room.description}
          </p>

          {/* Luxury Specifications Grid */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-brand-gold/10 text-center text-xs font-sans text-slate-600 bg-[#FBF9F6]/50 rounded-lg">
            <div className="flex flex-col items-center justify-center p-1.5 border-r border-brand-gold/10">
              <Maximize className="w-4 h-4 text-[#C9A66B] mb-1 stroke-[1.5]" />
              <span className="font-semibold text-brand-dark">{room.size}</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider mt-0.5">Floor Space</span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 border-r border-brand-gold/10">
              <Users className="w-4 h-4 text-[#C9A66B] mb-1 stroke-[1.5]" />
              <span className="font-semibold text-brand-dark">{room.guests}</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider mt-0.5">Capacity</span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5">
              <Bed className="w-4 h-4 text-[#C9A66B] mb-1 stroke-[1.5]" />
              <span className="font-semibold text-brand-dark">Pillowtop</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider mt-0.5">Luxury Bed</span>
            </div>
          </div>
        </div>

        {/* Amenity Highlights & Actions */}
        <div className="space-y-6 pt-2">
          {/* List of high-end details */}
          <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
            {room.amenities.slice(0, 3).map((amenity, i) => (
              <span
                key={i}
                className="text-[10px] bg-slate-50 text-slate-600 border border-slate-200/60 px-2.5 py-1 rounded-md font-sans font-medium flex items-center gap-1"
              >
                <Check className="w-2.5 h-2.5 text-[#2F5D50]" />
                {amenity}
              </span>
            ))}
            {room.amenities.length > 3 && (
              <span className="text-[10px] text-brand-gold font-semibold bg-brand-gold/5 px-2.5 py-1 rounded-md border border-brand-gold/10">
                +{room.amenities.length - 3} premium features
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <div className="text-left">
              <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Estimated Rate</span>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-2xl font-bold text-[#2F5D50]">R {room.price.toLocaleString()}</span>
                <span className="text-xs text-slate-500 font-sans">/ night</span>
              </div>
            </div>

            <button
              onClick={() => onBookClick(room.id)}
              className="bg-[#2F5D50] hover:bg-[#1c3d34] text-[#dfc599] hover:text-white border border-brand-gold/30 px-5 py-3 rounded-xl font-sans font-bold tracking-widest text-xs uppercase shadow-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <CalendarRange className="w-3.5 h-3.5" />
              Inquire Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Rooms({ onBookClick }: RoomsProps) {
  return (
    <section id="rooms" className="py-24 bg-white border-b border-brand-gold/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.2em' }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold text-[#C9A66B] uppercase tracking-[0.2em]"
          >
            Refined Living Spaces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F5D50]"
          >
            Our Luxurious Guest Rooms
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-sm sm:text-base font-light"
          >
            Each chamber is uniquely styled to showcase the historical Cape-Dutch heritage of Colesberg while delivering 4-star modern hospitality and pure tranquil rest.
          </motion.p>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS_DATA.map((room, index) => (
            <RoomCard key={room.id} room={room} onBookClick={onBookClick} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
