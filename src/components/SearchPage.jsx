import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchBuses } from '../redux/busSlice';
import '../styles/SearchPage.css';

const cities = ['Hyderabad', 'Bangalore', 'Mumbai', 'Chennai'];

function SearchPage({onBusSelect,SelectedBus}) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const dispatch = useDispatch();
  const buses = useSelector((state) => state.bus.filteredBuses);
  const [warning, setWarning] = useState('');

  


  
  const handleSearch = () => {
    if (!from || !to || !date) {
      setWarning('Please select source, destination, and travel date.');
    } else if (from === to) {
      setWarning('Source and destination cannot be the same.');
    } else {
      setWarning('');
      dispatch(searchBuses({ from, to, date }));
    }
  };
  

  return (
    <div className="search-container">
      <h2>Search Buses</h2>
      <div className="search-fields">
        <label>From:</label>
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="">Select</option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>

        <label>To:</label>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="">Select</option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>

        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {warning && <p className="warning-text">{warning}</p>}

      <h3 style={{ marginTop: '2rem' }}>Available Buses:</h3>
      {buses.length === 0 ? (
        <div className="empty-state">
          <img src="/no-bus.png" alt="No buses" />
          <p>No buses found for the selected route.</p>
        </div>
      ) : (
        buses.map((bus) => (
          <div key={bus.id} className={SelectedBus === bus ? "selected-card" :"bus-card"}>
            <p><strong>Bus No:</strong> {bus.busNumber}</p>
            <p><strong>Route:</strong> {bus.source} → {bus.destination}</p>
            <p><strong>Departure:</strong> {new Date(bus.departureTime).toLocaleString()}</p>
            <p><strong>Available Seats:</strong> {bus.availableSeats}</p>
            <p><strong>Fare:</strong> ₹{bus.fare}</p>
            {SelectedBus === bus ? null :
            <button onClick={() => {
              onBusSelect(bus);
            }}>Book Now</button>
          }
          </div>
        ))
      )}
    </div>
  );
}

export default SearchPage;
