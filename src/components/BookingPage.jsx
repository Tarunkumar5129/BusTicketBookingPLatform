import React, { useEffect, useState } from 'react';
import '../styles/BookingPage.css'
import { useNavigate } from 'react-router-dom';



const BookingPage = ({ selectedBus, onClose ,inline, onConfirmBooking}) => {
  const id = selectedBus.id;
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(()=>{
   setSelectedSeats([]);
  },id);

  useEffect(() => {
    const fetchBusDetails = async () => {
      try {
        const res = await fetch(`http://localhost:5173/api/Bus/${id}`);
        const data = await res.json();
        setBus(data);
      } catch (error) {
        console.error('Error fetching bus:', error);
      }
    };

    fetchBusDetails();
  }, [id]);

  const handleSeatClick = (seat) => {
    if (bus.bookedSeats.includes(seat)) return;

    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };
  
const handleConfirmBooking = () => {
  if (onConfirmBooking) {
    onConfirmBooking({
      busId: bus.id,
      selectedSeats: selectedSeats,
      totalFare: totalFare,
    });
  }
};


  if (!bus) return <div>Loading...</div>;

  const seats = Array.from({ length: bus.totalSeats }, (_, i) => i + 1);

  const totalFare = selectedSeats.length * bus.fare;

 return (
  <div className={inline ? "booking-inline-container" : "booking-container" }>
    <div className="glass-box">
      <h2>Booking for Bus {bus.busNumber}</h2>
      <p>{bus.source} → {bus.destination}</p>
      <p>Total Seats: {bus.totalSeats}</p>
      <p>Booked Seats: {bus.bookedSeats.length}</p>

      <div className="seat-legend">
        <div><span className="seat available"></span> Available</div>
        <div><span className="seat selected"></span> Selected</div>
        <div><span className="seat booked"></span> Booked</div>
      </div>

    
      <div className="seat-grid-horizontal">
        {seats.map((seat) => {
          const isBooked = bus.bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          const seatClass = isBooked
            ? 'seat booked'
            : isSelected
            ? 'seat selected'
            : 'seat available';

          return (
            <button
              key={seat}
              className={seatClass}
              onClick={() => handleSeatClick(seat)}
              disabled={isBooked}
            >
              {seat}
            </button>
          );
        })}
      </div>

      <h3>Selected Seats: {selectedSeats.join(', ') || 'None'}</h3>
      <div className="total-fare">Total: ₹{totalFare}</div>

      <div className="booking-footer">
        <button
          className="book-btn"
          disabled={selectedSeats.length === 0}
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </button>
        <button className="book-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  </div>
);


};

export default BookingPage;
