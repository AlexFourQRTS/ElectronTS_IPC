import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DataState {
  items: DataItem[];
  ipcStatus: string;
  count: number;
}

type DataItem = {
  id: string;
  text: string;
};

const initialState: DataState = {
  items: [],
  ipcStatus: 'Await Message',
  count: 7,
};


const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<string>) => {
      state.items.push({ id: Date.now().toString(), text: action.payload });
    },


    setCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },

    updateItem: (state, action: PayloadAction<{ id: string; newText: string }>) => {

      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.text = action.payload.newText;

    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    setIpcStatus: (state, action: PayloadAction<string>) => {
      state.ipcStatus = action.payload;
    }
  },
});

export const { addItem, updateItem, deleteItem, setIpcStatus, setCount } = dataSlice.actions;

export const store = configureStore({
  reducer: { data: dataSlice.reducer }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;