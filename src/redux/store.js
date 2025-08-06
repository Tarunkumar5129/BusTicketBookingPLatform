import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import busReducer from './busSlice';
import bookingReducer from './bookingSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    bus: busReducer,
    booking: bookingReducer, 
  },
});

export default store;
