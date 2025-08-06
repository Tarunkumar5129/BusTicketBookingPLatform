import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


const BACKEND_URL = 'http://localhost:5173/api/Bus';


export const searchBuses = createAsyncThunk(
  'bus/fetchBuses',
  async ({ from, to, date }, thunkAPI) => {
    try {
      const response = await axios.get(`${BACKEND_URL}/search`, {
        params: { from, to, date },
      });
      return response.data; 
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Server error');
    }
  }
);

const busSlice = createSlice({
  name: 'bus',
  initialState: {
    buses: [],
    filteredBuses: [],
    loading: false,
    error: null,
  },
  reducers: {
    reduceSeat: (state, action) => {
      const bus = state.filteredBuses.find((b) => b.id === action.payload.busId);
      if (bus && bus.availableSeats > 0) {
        bus.availableSeats -= 1;
      }
    },
    increaseSeat: (state, action) => {
      const bus = state.filteredBuses.find((b) => b.id === action.payload.busId);
      if (bus && bus.availableSeats < bus.totalSeats) {
        bus.availableSeats += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchBuses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchBuses.fulfilled, (state, action) => {
        state.loading = false;
        state.filteredBuses = action.payload;
      })
      .addCase(searchBuses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { reduceSeat, increaseSeat } = busSlice.actions;
export default busSlice.reducer;
