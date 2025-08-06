
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitBooking } from '../redux/bookingSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/PaymentPage.css'; 
import { ObjectId } from 'bson';

function PaymentPage(data ) {
  const dispatch = useDispatch();
 const user = useSelector((state) => state.user.currentUser);
const [bus, setBus] = useState(null);
const  busId=data.data.busId;
const  selectedSeats=data.data.selectedSeats;
const  totalFare  = data.data.totalFare;

useEffect(() => {
  if (!busId || bus) return;
  fetch(`http://localhost:5173/api/Bus/${busId}`)
    .then(res => res.json())
    .then(data => setBus(data));
}, [busId]);

  if (!bus || !user) {

    return (
      <div className="payment-wrapper">
        <div className="payment-box">
          <p className="no-seats">Invalid payment session.</p>
        </div>
      </div>
    );
  }


const handlePayment = async () => {
  if (bus.availableSeats <= 0 || selectedSeats.length === 0) {
    toast.error('No seats selected or available!', {
      position: 'top-center',
      autoClose: 2000,
    });
    return;
  }
  try {
    const seatCheckResponse = await fetch(`http://localhost:5173/api/Bus/${bus.id}`);
    if (!seatCheckResponse.ok) {
      throw new Error('Failed to verify seat availability.');
    }

    const busData = await seatCheckResponse.json();
    const latestBookedSeats = busData.bookedSeats;  
    const conflict = selectedSeats.some(seat => latestBookedSeats.includes(seat));
    if (conflict) {
      toast.error('Some has already booked the seats. Please reselect.', {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    const response = await fetch(`http://localhost:5173/api/Bus/${bus.id}/booked-seats`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(selectedSeats),
    });

    console.log(user.id);
    if (response.ok) {
      dispatch(submitBooking({
        id: new ObjectId().toString(),
        busId: bus.id,
        userId: user.id,
        busNumber: bus.busNumber,
        seatsBooked: selectedSeats,
        from: bus.source,
        to: bus.destination,
        journeyDate: bus.departureTime,
        totalFarePaid: selectedSeats.length * bus.fare
      }));
      toast.success('Ticket booked successfully!', {
        position: 'top-center',
        autoClose: 2000,
        onClose: () => data.onClose(),
      });
    } else {
      toast.error('Failed to book seats. Please try again.', {
        position: 'top-center',
        autoClose: 2000,
      });
    }
  } catch (error) {
    console.error('Payment error:', error);
    toast.error('Something went wrong. Try again later.', {
      position: 'top-center',
      autoClose: 2000,
    });
  }
};


  return (   
    <div className="payment-wrapper">
      <div className="payment-box">
        <h2>Payment</h2>
        <p><strong>Passenger:</strong> {user.username}</p>
        <p><strong>Route:</strong> {bus.source} → {bus.destination}</p>
        <p><strong>Selected Seats No:</strong> {selectedSeats.join(', ')}</p>
<p><strong>Amount:</strong> ₹{totalFare}</p>

        <button className="pay-btn" onClick={handlePayment}>
          Pay ₹{totalFare}
        </button>
      </div>
      <ToastContainer />
    </div>
    
  );
}

export default PaymentPage;