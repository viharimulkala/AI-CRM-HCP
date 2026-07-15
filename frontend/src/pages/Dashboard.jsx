import Grid from "@mui/material/Grid";
import {
  Paper,
  Typography,
  Box,
} from "@mui/material";

import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

import InteractionForm from "../components/InteractionForm";
import AIChat from "../components/AIChat";
import SearchHCP from "../components/SearchHCP";

export default function Dashboard() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#EAF8FF 0%,#F7FCFF 40%,#FFFFFF 100%)",
        p: { xs: 2, md: 4 },
      }}
    >
      {/* Header */}
      <Paper
        elevation={0}
        sx={{
          mb: 4,
          p: 3,
          borderRadius: 4,
          background:
            "linear-gradient(90deg,#0EA5E9,#38BDF8,#7DD3FC)",
          color: "white",
          boxShadow: "0 12px 30px rgba(14,165,233,0.25)",
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <MedicalServicesIcon sx={{ fontSize: 42 }} />

          <Box>
            <Typography variant="h4" fontWeight="bold">
              AI-First CRM
            </Typography>

            <Typography
              variant="body1"
              sx={{
                opacity: 0.9,
                mt: 0.5,
              }}
            >
              Healthcare Professional Interaction Management
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Interaction Form */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: "#FFFFFF",
              border: "1px solid #D8F1FF",
              transition: "0.3s",
              boxShadow: "0 8px 25px rgba(14,165,233,0.08)",

              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow:
                  "0 18px 35px rgba(14,165,233,0.16)",
              },
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              color="#0284C7"
              mb={2}
            >
              📝 Record Interaction
            </Typography>

            <InteractionForm />
          </Paper>
        </Grid>

        {/* AI Chat */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: "80vh",
              borderRadius: 4,
              bgcolor: "#F9FDFF",
              border: "1px solid #D8F1FF",
              transition: "0.3s",
              boxShadow: "0 8px 25px rgba(14,165,233,0.08)",

              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow:
                  "0 18px 35px rgba(14,165,233,0.16)",
              },
            }}
          >
            <AIChat />
          </Paper>
        </Grid>
      </Grid>

      {/* Search */}
      <Box mt={4}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            bgcolor: "#FFFFFF",
            border: "1px solid #D8F1FF",
            transition: "0.3s",
            boxShadow: "0 8px 25px rgba(14,165,233,0.08)",

            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow:
                "0 18px 35px rgba(14,165,233,0.16)",
            },
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            color="#0284C7"
            mb={2}
          >
            🔍 Search Healthcare Professionals
          </Typography>

          <SearchHCP />
        </Paper>
      </Box>
    </Box>
  );
}