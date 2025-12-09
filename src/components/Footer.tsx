import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      {/* Contact Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 p-3 rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Location</h4>
                    <p className="text-blue-200">
                      Bubble Ballers Arena<br />
                      Thrissur, Kerala, India
                    </p>
                    <Button
                      variant="link"
                      className="text-orange-400 hover:text-orange-300 p-0 h-auto mt-2"
                      onClick={() => window.open('https://maps.app.goo.gl/Z19Ye4BjkVkUmnXb7', '_blank')}
                    >
                      View on Google Maps →
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-500 p-3 rounded-full">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">WhatsApp</h4>
                    <p className="text-blue-200 mb-2">Quick bookings & inquiries</p>
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => window.open('https://wa.me/918848440750', '_blank')}
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-pink-500 p-3 rounded-full">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Instagram</h4>
                    <p className="text-blue-200 mb-2">@bubble_ballers</p>
                    <Button
                      variant="outline"
                      className="border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white"
                      onClick={() => window.open('https://www.instagram.com/bubble_ballers/', '_blank')}
                    >
                      <Instagram className="mr-2 h-4 w-4" />
                      Follow Us
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 p-3 rounded-full">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Phone</h4>
                    <p className="text-blue-200">+91 88484 40750</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-500 p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Email</h4>
                    <p className="text-blue-200">bubbleballersarena@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-200 text-sm">
              © 2024 Bubble Ballers. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-blue-200">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}