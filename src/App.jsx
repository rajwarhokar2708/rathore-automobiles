import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandsTicker from './components/BrandsTicker';
import Services from './components/Services';
import CostEstimator from './components/CostEstimator';
import Showcase from './components/Showcase';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import ContactMap from './components/ContactMap';
import EmergencyFAB from './components/EmergencyFAB';
import ConfirmationModal from './components/ConfirmationModal';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('General Servicing');
  const [modalDetails, setModalDetails] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSuccess = (formData) => {
    setModalDetails(formData);
    setIsModalOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <BrandsTicker />
        <Services onSelectService={handleSelectService} />
        <CostEstimator onApplyEstimate={handleSelectService} />
        <Showcase />
        <WhyUs />
        <Process />
        <Reviews />
        <FAQ />

        {/* Booking & Contact Section */}
        <section className="section" id="booking" style={{ borderBottom: 'none' }}>
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Schedule Your Visit</span>
              <h2>Book your car service or ask an expert.</h2>
              <p>
                Fill out the form below for instant booking confirmation or direct WhatsApp submission.
              </p>
            </div>

            <div
              id="contact"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '40px'
              }}
            >
              <BookingForm
                preselectedService={selectedService}
                onBookingSuccess={handleBookingSuccess}
              />
              <ContactMap />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <EmergencyFAB />
      <ConfirmationModal
        isOpen={isModalOpen}
        bookingDetails={modalDetails}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
