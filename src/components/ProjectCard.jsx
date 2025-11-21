import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Box } from "@mui/material";

export default function ProjectCard({ project, onJoinLeave }) {
  return (
    <Card
      variant="outlined"
      sx={{
        boxShadow: 3,
        borderRadius: 2,
        transition: "0.3s",
        "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
      }}
    >
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {project.title}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
          Hardware: {project.hardware}
        </Typography>

        {project.description && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            {project.description}
          </Typography>
        )}

        <Typography variant="body2" sx={{ mt: 1 }}>
          Members: {project.members.join(", ")}
        </Typography>

        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Button
            variant={project.joined ? "contained" : "outlined"}
            color={project.joined ? "success" : "primary"}
            onClick={() => onJoinLeave(project.id)}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              px: 3,
              transition: "all 0.3s ease",
            }}
          >
            {project.joined ? "Leave Project" : "Join Project"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
