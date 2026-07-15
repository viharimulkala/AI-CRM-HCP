import { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";

import { useDispatch } from "react-redux";
import {
  setFormData,
  setEditingId,
} from "../redux/interactionSlice";

import api from "../services/api";

export default function SearchHCP() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [results, setResults] = useState([]);

  const search = async () => {
    if (!name.trim()) return;

    try {
      const res = await api.get(`/search?hcp_name=${name}`);
      setResults(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert("Search failed");
    }
  };

  const handleEdit = (item) => {
    dispatch(setEditingId(item.id));

    dispatch(
      setFormData({
        hcp_name: item.hcp_name,
        interaction_type: item.interaction_type,
        date: item.date || "",
        time: item.time || "",
        attendees: item.attendees || "",
        topics: item.topics || "",
        materials: item.materials || "",
        samples: item.samples || "",
        sentiment: item.sentiment || "",
        outcome: item.outcome || "",
        follow_up: item.follow_up || "",
      })
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Paper sx={{ mt: 3, p: 3 }}>
      <Typography variant="h6" mb={2}>
        Search HCP
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField
          fullWidth
          label="HCP Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={search}
        >
          Search
        </Button>
      </Box>

      <Box mt={3}>
        {results.length === 0 ? (
          <Typography color="text.secondary">
            No interactions found.
          </Typography>
        ) : (
          results.map((item) => (
            <Paper
              key={item.id}
              sx={{
                p: 2,
                mb: 2,
                border: "1px solid #ddd",
                borderRadius: 2,
              }}
            >
              <Typography>
                <b>HCP:</b> {item.hcp_name}
              </Typography>

              <Typography>
                <b>Interaction:</b> {item.interaction_type}
              </Typography>

              <Typography>
                <b>Topics:</b> {item.topics}
              </Typography>

              <Typography>
                <b>Sentiment:</b> {item.sentiment}
              </Typography>

              <Typography>
                <b>Outcome:</b> {item.outcome}
              </Typography>

              <Typography>
                <b>Follow-up:</b> {item.follow_up}
              </Typography>

              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => handleEdit(item)}
              >
                Edit
              </Button>
            </Paper>
          ))
        )}
      </Box>
    </Paper>
  );
}