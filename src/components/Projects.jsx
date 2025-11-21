import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { Container, Typography, Grid } from "@mui/material";

export default function Projects() {
  const currentUser = "Arnav Jain";

  // Sample project list
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Loihi Neuromorphic Interface",
      hardware: "Intel Loihi 2 Board",
      members: ["James", "Riya"],
      description: "Simulating spiking neural networks on Intel’s Loihi platform.",
      joined: true,
    },
    {
      id: 2,
      title: "Embedded Sensor Network",
      hardware: "ESP32 + Sensor Array",
      members: ["Alex", "Maya"],
      description: "IoT network collecting real-time environmental data.",
      joined: false,
    },
    {
      id: 3,
      title: "Hardware Checkout Tracker",
      hardware: "Raspberry Pi + SQLite",
      members: ["Josh", "Wirebacks"],
      description: "Tool to monitor and manage lab hardware usage efficiently.",
      joined: false,
    },
  ]);

  // Join / Leave handler
  const handleJoinLeave = (id) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;

    const endpoint = project.joined ? "/api/leave_project" : "/api/join_project";
    // call backend
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          alert(`Error: ${data.error}`);
          return;
        }
        alert(data.message || "Success");
        // update local state to reflect join/leave
        setProjects((prev) =>
          prev.map((p) =>
            p.id === id
              ? {
                  ...p,
                  joined: !p.joined,
                  members: p.joined
                    ? p.members.filter((m) => m !== currentUser)
                    : [...p.members, currentUser],
                }
              : p
          )
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Network error contacting backend");
      });
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="body1" sx={{ mb: 3, textAlign: "center" }}>
        These are example ECE 461L and research projects that I’ve been involved
        in or plan to expand. Use the buttons to simulate joining or leaving a
        project.
      </Typography>

      <Grid container spacing={3}>
        {projects.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProjectCard project={p} onJoinLeave={handleJoinLeave} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}