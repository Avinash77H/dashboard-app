import { createSlice } from "@reduxjs/toolkit";
import { loadFromLocal, saveToLocal } from "../../utils/localStorage";
import initialData from "../../data/dashboard.json";

const STORAGE_KEY = "dashboard_v1";
const persisted = loadFromLocal(STORAGE_KEY) || initialData;

const slice = createSlice({
  name: "dashboard",
  initialState: persisted,
  reducers: {
    addWidget(state, action) {
      const { categoryId, widget } = action.payload;
      const cat = state.categories.find((c) => c.id === categoryId);
      if (cat) cat.widgets.push(widget);
      saveToLocal(STORAGE_KEY, state);
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const cat = state.categories.find((c) => c.id === categoryId);
      if (cat) cat.widgets = cat.widgets.filter((w) => w.id !== widgetId);
      saveToLocal(STORAGE_KEY, state);
    },
    setAll(state, action) {
      return action.payload;
    },
  },
});

export const { addWidget, removeWidget, setAll } = slice.actions;
export default slice.reducer;