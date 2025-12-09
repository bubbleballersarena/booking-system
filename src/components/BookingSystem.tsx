export default function BookingSystem() {
  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
            Book Your Slot
          </h2>
          <p className="text-xl text-gray-600">
            Reserve your soapy football experience today!
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <iframe 
            src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0iRTH3uQkggp52gJi_RskZWEJfVHAyFHnVNKlC44VO9D73nAJeWUHZ0rcPczrY2GHHZdKdOP3-?gv=true" 
            style={{ border: 0 }} 
            width="100%" 
            height="600" 
            frameBorder="0"
            title="Book Appointment"
          />
        </div>
      </div>
    </section>
  );
}