import {
  TextField,
  Typography,
  MenuItem,
  Button,
  Grid,
} from "@mui/material";
import api from "../services/api";

import { useSelector, useDispatch } from "react-redux";
import {
  updateField,
  setEditingId,
} from "../redux/interactionSlice";

export default function InteractionForm() {
  const dispatch = useDispatch();

  const formData = useSelector(
    (state) => state.interaction.formData
  );

  const editingId = useSelector(
    (state) => state.interaction.editingId
  );

  const handleChange = (e) => {
    dispatch(
      updateField({
        name: e.target.name,
        value: e.target.value,
      })
    );
  };

  const saveInteraction = async () => {
    try {
      if (editingId) {
        await api.put(`/interaction/${editingId}`, formData);

        alert("Interaction updated successfully!");

        dispatch(setEditingId(null));
      } else {
        alert("✅ Interaction updated successfully!.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update interaction.");
    }
  };

  return (
    <>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="HCP Name"
            name="hcp_name"
            value={formData.hcp_name}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            select
            label="Interaction Type"
            name="interaction_type"
            value={formData.interaction_type}
            onChange={handleChange}
          >
            <MenuItem value="Meeting">Meeting</MenuItem>
            <MenuItem value="Call">Call</MenuItem>
            <MenuItem value="Email">Email</MenuItem>
            <MenuItem value="Visit">Visit</MenuItem>
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label=""
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label=""
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Attendees"
            name="attendees"
            value={formData.attendees}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Topics Discussed"
            name="topics"
            value={formData.topics}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Materials Shared"
            name="materials"
            value={formData.materials}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Samples Distributed"
            name="samples"
            value={formData.samples}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="HCP Sentiment"
            name="sentiment"
            value={formData.sentiment}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Outcome"
            name="outcome"
            value={formData.outcome}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Follow-up Actions"
            name="follow_up"
            value={formData.follow_up}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Button
            variant="contained"
            sx={{ mr: 2 }}
            onClick={saveInteraction}
          >
            Save Interaction
          </Button>
        </Grid>
      </Grid>
    </>
    
  );
  
}