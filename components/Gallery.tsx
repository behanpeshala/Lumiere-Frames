"use client";

import { useEffect, useMemo, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Maximize2,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Photo = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  category_id: string;
  is_featured: boolean;
  categories: { name: string } | null;
};

const categoryOptions = [
  "All",
  "Portraits",
  "Graduation",
  "Events",
];

// Fallback high-fashion photography curation if DB has empty records or is loading
const curatedShowcase: Photo[] = [
  {
    id: "sample-1",
    title: "Golden Hour Solitude",
    description: "Natural golden hour portrait capturing warmth, subtle emotion, and serene elegance.",
    image_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    category_id: "c1",
    is_featured: true,
    categories: { name: "Portraits" },
  },
  {
    id: "sample-2",
    title: "Academic Triumph",
    description: "Cherishing years of dedication and scholastic pride in classic ceremonial regalia.",
    image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85",
    category_id: "c2",
    is_featured: false,
    categories: { name: "Graduation" },
  },
  {
    id: "sample-3",
    title: "The Evening Silhouette",
    description: "Candid emotional celebration framed under soft ambient event illuminations.",
    image_url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    category_id: "c3",
    is_featured: false,
    categories: { name: "Events" },
  },
  {
    id: "sample-4",
    title: "Editorial Monochrome",
    description: "Expressive studio portrait highlighting timeless facial contours and quiet confidence.",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
    category_id: "c1",
    is_featured: false,
    categories: { name: "Portraits" },
  },
  {
    id: "sample-5",
    title: "A Milestone Remembered",
    description: "Vibrant graduation memories surrounded by family joy and university heritage.",
    image_url: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=85",
    category_id: "c2",
    is_featured: false,
    categories: { name: "Graduation" },
  },
  {
    id: "sample-6",
    title: "Luminous Celebrations",
    description: "Dynamic moments of laughter and unforgettable togetherness captured in motion.",
    image_url: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=85",
    category_id: "c3",
    is_featured: false,
    categories: { name: "Events" },
  },
];

export default function Gallery() {
  const supabase = useMemo(() => createClient(), []);

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      try {
        const { data, error } = await supabase
          .from("photos")
          .select(`
            id,
            title,
            description,
            image_url,
            category_id,
            is_featured,
            categories ( name )
          `)
          .eq("is_published", true)
          .order("created_at", { ascending: false });

        if (!error && data && data.length > 0) {
          setPhotos(data as unknown as Photo[]);
        } else {
          // Gracefully fallback to curated photos if database is empty so portfolio shines
          setPhotos(curatedShowcase);
        }
      } catch {
        setPhotos(curatedShowcase);
      } finally {
        setLoading(false);
      }
    }

    loadPhotos();
  }, [supabase]);

  const displayList = photos.length > 0 ? photos : curatedShowcase;

  const filteredPhotos = displayList.filter((photo) => {
    if (activeCategory === "All") return true;
    return photo.categories?.name?.toLowerCase() === activeCategory.toLowerCase();
  });

  const featuredPhoto = filteredPhotos.find((photo) => photo.is_featured) || filteredPhotos[0];

  const galleryPhotos = filteredPhotos.filter(
    (photo) => photo.id !== featuredPhoto?.id
  );

  const selectedIndex = filteredPhotos.findIndex(
    (photo) => photo.id === selectedId
  );

  const selectedPhoto =
    selectedIndex >= 0 ? filteredPhotos[selectedIndex] : null;

  function showPrevious() {
    if (selectedIndex < 0 || filteredPhotos.length === 0) return;
    const previousIndex =
      (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setSelectedId(filteredPhotos[previousIndex].id);
  }

  function showNext() {
    if (selectedIndex < 0 || filteredPhotos.length === 0) return;
    const nextIndex = (selectedIndex + 1) % filteredPhotos.length;
    setSelectedId(filteredPhotos[nextIndex].id);
  }

  useEffect(() => {
    if (!selectedPhoto) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedId, selectedPhoto, selectedIndex, filteredPhotos]);

  return (
    <section
      id="gallery"
      className="relative bg-[#070707] text-white py-28 md:py-36 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* AMBIENT GLOW */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#c5a572]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[#c5a572]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADER */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 mb-5">
            <Sparkles size={12} className="text-[#c5a572]" />
            <span className="text-[#eedec4] text-[10px] sm:text-xs tracking-[0.35em] uppercase font-medium">
              Curated Portfolio
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight">
            Captured <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">Moments</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-5 text-sm sm:text-base font-light leading-relaxed">
            Each frame is an intimate visual chronicle — preserving emotion,
            natural beauty, and memories meant to last generations.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-16">
          {categoryOptions.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#c5a572] text-[#070707] shadow-[0_0_20px_-3px_rgba(197,165,114,0.4)] scale-105"
                    : "border border-white/10 text-gray-400 hover:text-white hover:border-[#c5a572]/50 bg-white/[0.02]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* LOADING SKELETON */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-96 rounded-2xl bg-white/[0.03] border border-white/5 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* FEATURED PHOTOGRAPH SPOTLIGHT */}
        {!loading && featuredPhoto && (
          <div className="mb-14">
            <button
              onClick={() => setSelectedId(featuredPhoto.id)}
              className="group relative block w-full h-[380px] sm:h-[480px] md:h-[600px] rounded-3xl overflow-hidden border border-white/10 bg-[#121212] text-left transition-all duration-500 hover:border-[#c5a572]/60 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]"
            >
              <img
                src={featuredPhoto.image_url}
                alt={featuredPhoto.title}
                className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              {/* BADGE */}
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-[#070707]/80 backdrop-blur-md border border-[#c5a572]/40 px-4 py-2 rounded-full">
                <Camera size={13} className="text-[#c5a572]" />
                <span className="text-[#eedec4] text-[10px] tracking-[0.25em] uppercase font-medium">
                  Spotlight Story
                </span>
              </div>

              {/* DETAILS */}
              <div className="absolute bottom-8 left-6 sm:left-10 right-6 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <span className="text-[#c5a572] text-[10px] tracking-[0.35em] uppercase font-medium">
                    {featuredPhoto.categories?.name || "Signature Work"}
                  </span>
                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-light text-white mt-1 group-hover:text-[#eedec4] transition-colors">
                    {featuredPhoto.title}
                  </h3>
                  {featuredPhoto.description && (
                    <p className="text-gray-300 text-xs sm:text-sm mt-3 line-clamp-2 max-w-lg font-light">
                      {featuredPhoto.description}
                    </p>
                  )}
                </div>

                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs tracking-widest text-white group-hover:bg-[#c5a572] group-hover:text-black group-hover:border-[#c5a572] transition-all">
                  <Maximize2 size={13} />
                  <span>VIEW FRAME</span>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* PHOTO MASONRY / GRID */}
        {!loading && galleryPhotos.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryPhotos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelectedId(photo.id)}
                className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111111] text-left transition-all duration-500 hover:border-[#c5a572]/50 hover:shadow-2xl"
              >
                <img
                  src={photo.image_url}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <span className="text-[#c5a572] text-[9px] tracking-[0.3em] uppercase font-medium">
                    {photo.categories?.name || "Collection"}
                  </span>
                  <h4 className="text-lg sm:text-xl font-light text-white mt-1">
                    {photo.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-gray-300 mt-3">
                    <Maximize2 size={12} className="text-[#c5a572]" />
                    <span>Expand view</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* FOOTER NOTE */}
        <div className="text-center mt-20 pt-8 border-t border-white/[0.06]">
          <p className="text-gray-400 text-xs tracking-[0.3em] uppercase">
            Every session includes custom color grading & high-resolution digital delivery
          </p>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedId(null)}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setSelectedId(null)}
            className="absolute top-6 right-6 z-30 p-2.5 rounded-full border border-white/20 bg-white/5 text-white/80 hover:text-white hover:border-[#c5a572] hover:bg-[#c5a572]/20 transition-all"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/60 text-white/80 hover:text-[#eedec4] hover:border-[#c5a572] transition-all"
            aria-label="Previous photograph"
          >
            <ChevronLeft size={28} />
          </button>

          {/* IMAGE CONTAINER */}
          <div
            className="max-w-5xl max-h-full flex flex-col items-center z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#070707]">
              <img
                src={selectedPhoto.image_url}
                alt={selectedPhoto.title}
                className="max-h-[70vh] sm:max-h-[75vh] w-auto object-contain"
              />
            </div>

            {/* LIGHTBOX METADATA */}
            <div className="text-center mt-6 max-w-xl px-4">
              <span className="text-[#c5a572] text-[10px] tracking-[0.3em] uppercase font-medium">
                {selectedPhoto.categories?.name || "Portfolio Frame"}
              </span>

              <h3 className="text-xl sm:text-3xl font-light text-white mt-1">
                {selectedPhoto.title}
              </h3>

              {selectedPhoto.description && (
                <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light">
                  {selectedPhoto.description}
                </p>
              )}

              <div className="flex items-center justify-center gap-6 mt-4">
                <span className="text-gray-400 text-xs tracking-widest">
                  [ {String(selectedIndex + 1).padStart(2, "0")} / {String(filteredPhotos.length).padStart(2, "0")} ]
                </span>

                <a
                  href={`https://wa.me/94702243374?text=${encodeURIComponent(
                    `Hi Lumiere Frames! I love this photograph: "${selectedPhoto.title}". Can I inquire about a similar shoot?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#c5a572] hover:text-[#eedec4] underline underline-offset-4 tracking-wider"
                >
                  <MessageCircle size={14} />
                  Book a shoot like this
                </a>
              </div>
            </div>
          </div>

          {/* NEXT BUTTON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/60 text-white/80 hover:text-[#eedec4] hover:border-[#c5a572] transition-all"
            aria-label="Next photograph"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
