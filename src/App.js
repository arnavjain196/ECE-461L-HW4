import React from "react";
import Projects from "./components/Projects";
import { Box, Typography } from "@mui/material";

function App() {
  return (
    <Box sx={{ padding: 4 }}>
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          color: "primary.main",
          fontWeight: 600,
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        Arnav Jain — Project Dashboard
      </Typography>
      <Projects />
    </Box>
  );
}

export default App;