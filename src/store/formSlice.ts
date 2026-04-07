import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type FormState = {
  date: string;
  time: string;
};

const initialState: FormState = {
  date: '',
  time: '',
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setFormData: (state, action: PayloadAction<FormState>) => {
      state.date = action.payload.date;
      state.time = action.payload.time;
    },
    setDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload;
    },
    setTime: (state, action: PayloadAction<string>) => {
      state.time = action.payload;
    },
    resetForm: (state) => {
      state.date = '';
      state.time = '';
    },
  },
});

export const { setFormData, setDate, setTime, resetForm } = formSlice.actions;
export default formSlice.reducer;
