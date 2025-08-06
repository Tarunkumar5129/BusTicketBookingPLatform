import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const submitBooking = createAsyncThunk(
  'booking/submitBooking',
  async (bookingData, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post('http://localhost:5173/api/Booking', bookingData);
      dispatch(addBooking(response.data)); 
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchBookingsForUser = createAsyncThunk(
  'booking/fetchBookingsForUser',
  async (userId, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(`http://localhost:5173/api/Booking/${userId}`);
      dispatch(setBookings(response.data));
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const deleteBooking = createAsyncThunk(
  'booking/deleteBooking',
  async (bookingId, { dispatch, rejectWithValue }) => {
    try {
      await axios.delete(`http://localhost:5173/api/Booking/delete/${bookingId}`);
      dispatch(removeBooking(bookingId));
      return bookingId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    bookings: [],
  },
  reducers: {
    setBookings: (state, action) => {
      state.bookings = action.payload;
    },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
    clearBookings: (state) => {
      state.bookings = [];
    },
   
    removeBooking: (state, action) => {
      state.bookings = state.bookings.filter(b => b.id !== action.payload);
    },
  },
});

export const {
  setBookings,
  addBooking,
  clearBookings,
  removeBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
