import { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material";

import { useDispatch } from "react-redux";
import { setFormData } from "../redux/interactionSlice";

import api from "../services/api";

export default function AIChat() {

  const dispatch = useDispatch();

  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const sendMessage = async () => {

    if (!message.trim()) {
      alert("Please enter interaction details.");
      return;
    }

    try {

      const res = await api.post("/chat", {
        message,
      });

      dispatch(setFormData(res.data));

      setStatus("✅ Interaction extracted successfully.");

      setMessage("");

    } catch (err) {

      console.error(err);

      setStatus("❌ Failed to connect to AI.");

    }
  };

  return (
    <Box>

      <Typography variant="h6" mb={2}>
        AI Assistant
      </Typography>

      <TextField
        multiline
        rows={7}
        fullWidth
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Describe the interaction..."
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={sendMessage}
      >
        Extract with AI
      </Button>

      <Typography mt={3} fontWeight="bold">
        Status
      </Typography>

      <Box
        sx={{
          mt: 1,
          p: 2,
          border: "1px solid #ddd",
          borderRadius: 2,
          minHeight: "80px",
        }}
      >
        {status}
      </Box>

    </Box>
  );
}