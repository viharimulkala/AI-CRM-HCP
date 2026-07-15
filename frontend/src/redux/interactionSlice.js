import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  editingId: null,

  formData: {
    hcp_name: "",
    interaction_type: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: "",
    samples: "",
    sentiment: "",
    outcome: "",
    follow_up: "",
  },
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,

  reducers: {
    setFormData: (state, action) => {
      state.formData = action.payload;
    },

    updateField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },

    setEditingId: (state, action) => {
      state.editingId = action.payload;
    },

    clearForm: (state) => {
      state.formData = initialState.formData;
      state.editingId = null;
    },
  },
});

export const {
  setFormData,
  updateField,
  setEditingId,
  clearForm,
} = interactionSlice.actions;

export default interactionSlice.reducer;