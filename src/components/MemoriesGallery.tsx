import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { supabase, Memory } from "@/lib/supabase";

export default function MemoriesGallery() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemories = async () => {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data && !error) {
        setMemories(data);
      }
      setLoading(false);
    };
    fetchMemories();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350; // Width of card + gap
      const newScrollPosition = 
        scrollContainerRef.current.scrollLeft + 
        (direction === "right" ? scrollAmount : -scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="py-12 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-2 drop-shadow-lg">
            Memories from the Arena
          </h2>
          <p className="text-xl text-blue-50">
            See the fun, laughter, and unforgettable moments!
          </p>
        </div>

        {/* Horizontally Scrollable Strip with Navigation */}
        <div className="relative group">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
            </div>
          ) : memories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white text-lg">No memories yet. Check back soon!</p>
            </div>
          ) : (
            <>
              {/* Left Arrow */}
              <Button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-blue-600 rounded-full h-12 w-12 p-0 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              {/* Right Arrow */}
              <Button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-blue-600 rounded-full h-12 w-12 p-0 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              <div 
                ref={scrollContainerRef}
                className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory scroll-smooth"
              >
                {memories.map((memory, index) => (
                  <Card 
                    key={index}
                    className="flex-shrink-0 w-80 h-64 relative overflow-hidden border-4 border-white shadow-2xl hover:scale-105 transition-transform duration-300 snap-center group cursor-pointer"
                  >
                    <img 
                      src={memory.url}
                      alt={memory.caption}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Video Play Overlay */}
                    {memory.type === "video" && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                        <div className="bg-white/90 rounded-full p-4 shadow-xl">
                          <Play className="h-8 w-8 text-blue-600 fill-blue-600" />
                        </div>
                      </div>
                    )}

                    {/* Caption Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <p className="text-white font-semibold text-lg drop-shadow-md">
                        {memory.caption}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Scroll Hint */}
              <div className="text-center mt-4">
                <p className="text-white/80 text-sm">
                  Use arrow buttons or drag to see more memories
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}