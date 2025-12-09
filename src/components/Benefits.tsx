import { Brain, Activity, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Benefits() {
  const benefits = [
    {
      icon: Brain,
      title: "Psychological Benefits",
      description: "Reduce stress, boost mood, and enhance mental well-being through laughter and play. Perfect for breaking daily routines and creating joyful memories.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: Activity,
      title: "Physical Coordination",
      description: "Improve balance, agility, and core strength while having fun. The slippery surface challenges your body in unique ways, enhancing motor skills.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: Heart,
      title: "Social Connection",
      description: "Build stronger bonds with friends, family, or colleagues. Shared laughter and teamwork create lasting connections and unforgettable experiences.",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
            Why Bubble Ballers?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            More than just a game - it's a complete experience for your mind, body, and soul
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className={`${benefit.bgColor} border-0 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300`}
            >
              <CardContent className="p-8">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                  <benefit.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {benefit.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Visual Element */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-full shadow-lg">
            <p className="text-lg font-bold">
              Perfect for birthdays, corporate events, team building & more!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}