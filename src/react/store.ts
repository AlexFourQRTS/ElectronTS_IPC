import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DataItem {
  id: string;
  text: string;
}

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    items: [] as DataItem[],
    ipcStatus: 'Ready',
  },
  reducers: {

    addItem: (state, action: PayloadAction<string>) => {
      state.items.push({ id: Date.now().toString(), text: action.payload });
    },

    updateItem: (state, action: PayloadAction<{ id: string; newText: string }>) => {
      // @ts-ignore
      const item = state.items.find(i => i.id === action.id);
      // @ts-ignore
      if (item) item.text = action.newText;
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    setIpcStatus: (state, action: PayloadAction<string>) => {
      state.ipcStatus = action.payload;
    }
  },
});

export const { addItem, updateItem, deleteItem, setIpcStatus } = dataSlice.actions;
export const store = configureStore({ reducer: { data: dataSlice.reducer } });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;