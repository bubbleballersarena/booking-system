import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { supabase, HeroImage } from "@/lib/supabase";

interface HeroProps {
  onBookingClick?: () => void;
  onTeamFinderClick?: () => void;
}

export default function Hero({ onBookingClick, onTeamFinderClick }: HeroProps) {
  const [heroImages, setHeroImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch hero images from Supabase
  useEffect(() => {
    const fetchHeroImages = async () => {
      const { data, error } = await supabase
        .from('hero_images')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (data && !error) {
        setHeroImages(data.map((img: HeroImage) => img.url));
      }
      setLoading(false);
    };
    fetchHeroImages();
  }, []);

  // Auto-scroll effect
  useEffect(() => {
    if (heroImages.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Animated Bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="bubble absolute rounded-full bg-white/20 backdrop-blur-sm"
            style={{
              width: `${Math.random() * 60 + 20}px`,
              height: `${Math.random() * 60 + 20}px`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4 py-20 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-8 animate-bounce">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-5xl">⚽</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-lg">
          BUBBLE BALLERS
        </h1>
        
        <p className="text-2xl md:text-3xl text-white font-bold mb-4 drop-shadow-md">
          Soapy Football Arena
        </p>
        
        <p className="text-xl text-blue-50 mb-8 max-w-2xl">
          Thrissur, Kerala's First Inflatable Soapy Football Experience
        </p>

        {/* Auto-Scrolling Image Carousel */}
        <div className="w-full max-w-4xl mb-12 rounded-2xl overflow-hidden shadow-2xl relative group">
          {/* Images Container */}
          <div className="relative aspect-video bg-blue-700">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
              </div>
            ) : heroImages.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-lg">No images available</p>
              </div>
            ) : (
              heroImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentImageIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img 
                    src={image}
                    alt={`Bubble Ballers Arena ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            )}
          </div>

          {/* Navigation Arrows */}
          {heroImages.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-600 rounded-full h-10 w-10 flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-600 rounded-full h-10 w-10 flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {heroImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? "bg-white w-8" 
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* What is Soapy Football */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-3xl mb-12 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
            What is Soapy Football?
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Experience the ultimate fun sport! Play football on a slippery, soapy inflatable arena 
            where every move becomes an adventure. Slide, slip, and score in this hilarious and 
            exhilarating activity perfect for friends, families, and team building events.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6">
          <Button 
            size="lg" 
            onClick={onBookingClick}
            className="bg-orange-500 hover:bg-orange-600 text-white text-xl px-12 py-8 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-200 font-bold"
          >
            <Calendar className="mr-3 h-6 w-6" />
            Book Your Slot
          </Button>
          
          <Button 
            size="lg" 
            onClick={onTeamFinderClick}
            variant="outline"
            className="bg-white hover:bg-gray-50 text-blue-600 border-4 border-blue-600 text-xl px-12 py-8 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-200 font-bold"
          >
            <Users className="mr-3 h-6 w-6" />
            Find Teammates
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        .bubble {
          animation: float linear infinite;
          box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.3),
                      0 0 20px rgba(255, 255, 255, 0.2);
        }

        .bubble::before {
          content: '';
          position: absolute;
          top: 10%;
          left: 10%;
          width: 40%;
          height: 40%;
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent);
          border-radius: 50%;
        }
      `}</style>
    </section>
  );
}