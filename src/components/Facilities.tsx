import { Card, CardContent } from "@/components/ui/card";
import { ShowerHead, Shirt, Droplets, Shield, Heart, Sparkles } from "lucide-react";

export default function Facilities() {
  const facilities = [
    {
      icon: Shirt,
      title: "Changing Rooms",
      description: "Clean, spacious changing rooms for your convenience before and after the game",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: ShowerHead,
      title: "Shower Facilities",
      description: "Fresh hot water showers to clean up after your soapy adventure",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Droplets,
      title: "Foam Gun",
      description: "Professional foam equipment for the perfect soapy playing surface",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Shield,
      title: "Safety Gear",
      description: "Quality helmets and protective equipment provided for all players",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-blue-100 px-6 py-3 rounded-full mb-6">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-blue-900 font-bold text-lg">Your Safety & Comfort Matter</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
            Premium Facilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've thought of everything to make your experience safe, comfortable, and unforgettable. 
            From safety gear to shower facilities, we've got you covered!
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {facilities.map((facility, index) => (
            <Card 
              key={index}
              className="border-0 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 bg-white"
            >
              <CardContent className="p-6 text-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${facility.color} flex items-center justify-center mb-4 mx-auto shadow-lg`}>
                  <facility.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {facility.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Safety Message */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-cyan-500 border-0 shadow-2xl">
            <CardContent className="p-8 text-center">
              <Sparkles className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-white mb-4">
                Safety First, Fun Always!
              </h3>
              <p className="text-blue-50 text-lg leading-relaxed">
                Our trained staff ensures all safety protocols are followed. Every session includes 
                a safety briefing, and our equipment is regularly inspected and sanitized. 
                Play hard, stay safe, and create amazing memories!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}