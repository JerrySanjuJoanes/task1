'use client'

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
} from "@mui/material";
import { useMemo } from "react";

export const Backlog = () => {
  const tasks = useSelector(
    (state: RootState) => state.tasks.list
  );

  
  const backlogTasks = useMemo(() => {
    const filteredTasks = tasks.filter((task) => task.status !== "closed");
    console.log("Backlog tasks recalculated:", filteredTasks);
    return filteredTasks;
  }, [tasks]);

  return (
    <Box sx={{ p: 5 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>
        Backlog
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f4f5f7" }}>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Created By</strong></TableCell>
              <TableCell><strong>Assigned To</strong></TableCell>
              <TableCell><strong>Deadline</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {backlogTasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No tasks in backlog
                </TableCell>
              </TableRow>
            ) : (
              backlogTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>{task.createdBy}</TableCell>
                  <TableCell>{task.assignedTo}</TableCell>
                  <TableCell>{task.deadline}</TableCell>
                  <TableCell>
                    <span style={{
                      padding: "4px 8px",
                      borderRadius: "4px",
                      backgroundColor: getStatusColor(task.status),
                      color: "white",
                      fontSize: "12px",
                    }}>
                      {task.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}


function getStatusColor(status: string): string {
  const colors: { [key: string]: string } = {
    new: "#2196F3",
    active: "#FF9800",
    ready: "#4CAF50",
  };
  return colors[status] || "#9E9E9E";
}