import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/userSlice';
import '../styles/Dashboard.css';
import SearchPage from './SearchPage';
import BookingPage from './BookingPage';
import PaymentPage from './PaymentPage';


function Dashboard() {
  
  const [selectedBus, setSelectedBus] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const [showPayments, setShowPayments] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [bookingPageKey, setBookingPageKey] = useState(0);

  const handleclose = () =>{
    setSelectedBus(null);
  }
  const handleLogout = () => {
    dispatch(logout());
  };
  const handleConfirmBooking = (data) => {
  setPaymentData(data);        
  setShowPayments(true);       
};
  return (
    <div className="dashboard-container">
      <div className="header">
      <div className="dashboard-header">
        <h2>🚌 Online Bus Booking</h2>
        {user && <p className="welcome-text">Welcome, <strong>{user.username}</strong></p>}
      </div>
      </div>
      <div className="dashboard-main-row">
        <div className="dashboard-left">
          <SearchPage onBusSelect={setSelectedBus} SelectedBus={selectedBus}/>
        </div>

        <div className="dashboard-right">
          <button className="dashboard-button" onClick={() => navigate('/my-tickets')}>
            My Travel Tickets
          </button>

          
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <div className= "booking-page">
        {selectedBus ? 
        <BookingPage key={bookingPageKey} selectedBus={selectedBus} onClose={handleclose}  inline={true}  onConfirmBooking={handleConfirmBooking} /> :null 
        }
        {showPayments && (
  <div
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: '100vw',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      zIndex: 999,
    }}
    onClick={() => setShowPayments(false)} 
  >
    <div
      className={`payments-slide ${showPayments ? 'open' : ''}`}
  //     style={{
  //        position: 'fixed',
  // top: 0,
  // right: 0,
  // width: '25%',
  // height: '100%',
  // backgroundColor: 'white',
  // zIndex: 999,
  // boxShadow: '-2px 0 8px rgba(0,0,0,0.2)',
 
  //     }}
      onClick={(e) => e.stopPropagation()}
    >
      <PaymentPage
        data={paymentData} 
        onClose={() => { 
        setShowPayments(false);
        setBookingPageKey(prev => prev + 1);
        }}/>
    </div>
  </div>
)}


        </div>
      </div>
    </div>
  );
}

export default Dashboard;
