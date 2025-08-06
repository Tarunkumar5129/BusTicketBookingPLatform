import React, { useEffect , useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBookingsForUser, deleteBooking } from '../redux/bookingSlice';
import ConfirmDialog from '../components/ConfirmDialog';
import '../styles/MyTicketsPage.css';

function MyTicketsPage() {
   const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const allBookings = useSelector((state) => state.booking.bookings);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState(null);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchBookingsForUser(user.id));
    }
  }, [user, dispatch]);

  const handleCancelClick = (bookingId) => {
    setBookingToCancel(bookingId);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    dispatch(deleteBooking(bookingToCancel));
    setConfirmOpen(false);
    setBookingToCancel(null);
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setBookingToCancel(null);
  };


  return (
    <div className="whole"> 
    <div className="tickets-wrapper">
      <h2 className="tickets-title">My Booked Tickets</h2>
      {allBookings.length === 0 ? (
        <p className="no-ticket-msg">You have no booked tickets.</p>
      ) : (
        allBookings.map((booking, index) => (
          <div key={index} className="ticket-card">
            <p><strong>Bus Number:</strong> {booking.busNumber}</p>
            <p><strong>Route:</strong> {booking.from} → {booking.to}</p>
            <p><strong>Journey Date:</strong> {booking.journeyDate}</p>
            <p><strong>Seats Booked:</strong> {booking.seatsBooked?.join(", ") || "No seats"}</p>
            <p><strong>Amount Paid:</strong> ₹{booking.totalFarePaid}</p>
            <button className="cancel-btn" onClick={() => handleCancelClick(booking.id)}>
              Cancel Ticket
            </button>
          </div>
        ))
      )}
       {confirmOpen && (
        <ConfirmDialog
          message="Are you sure you want to cancel this booking?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
    </div>
  );
}

export default MyTicketsPage;
