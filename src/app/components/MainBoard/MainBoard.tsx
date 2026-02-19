'use client'

import { Box, Button, Card, CardActions, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper, Stack, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';


type Task = {
  id: number;
  title: string;
  createdBy: string;
  assignedTo: string;
  deadline: string;
}
type Column = {
  title : string;
  tasks: Task[];
} 

const initialColumns: Column[] = [
  {
    title: "New",
    tasks: [
      { id: 1, title: "Create Login UI", createdBy: "Alice", assignedTo: "Bob", deadline: "2026-02-25" },
      { id: 2, title: "Setup Database Schema", createdBy: "Alice", assignedTo: "Eve", deadline: "2026-02-26" },
    ],
  },
  {
    title: "Active",
    tasks: [
      { id: 3, title: "Implement Auth API", createdBy: "Sam", assignedTo: "Rita", deadline: "2026-02-28" },
    ],
  },
  {
    title: "Ready for Testing",
    tasks: [
      { id: 4, title: "Payment Integration", createdBy: "Nina", assignedTo: "Omar", deadline: "2026-03-02" },
    ],
  },
  {
    title: "Closed",
    tasks: [
      { id: 5, title: "Project Setup Complete", createdBy: "Lead", assignedTo: "Team", deadline: "2026-02-15" },
    ],
  },
];

export const MainBoard = () => {

  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [editDialog, setEditDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [addDialog, setAddDialog] = useState(false);
  const [selectedTask,setSelectedTask] = useState<{task:Task,columnIndex:number} | null>(null);
  const [selectedColumn,setSelectedColumn] = useState<number | null>(null);
  const [taskTitle, setTaskTitle] = useState("");
const [taskCreatedBy, setTaskCreatedBy] = useState("");
const [taskAssignedTo, setTaskAssignedTo] = useState("");
const [taskDeadline, setTaskDeadline] = useState("");


   const handleEditOpen = (task: Task, columnIndex: number) => {
    setSelectedTask({ task, columnIndex });
    setTaskTitle(task.title);
    setTaskCreatedBy(task.createdBy);
    setTaskAssignedTo(task.assignedTo);
    setTaskDeadline(task.deadline);
    setEditDialog(true);
  };

   const handleEditSave = () => {
    if (selectedTask) {
      const updatedColumns = [...columns];
      const taskIndex = updatedColumns[selectedTask.columnIndex].tasks.findIndex(
        (t) => t.id === selectedTask.task.id
      );
      updatedColumns[selectedTask.columnIndex].tasks[taskIndex].title = taskTitle;
      updatedColumns[selectedTask.columnIndex].tasks[taskIndex].createdBy = taskCreatedBy;
      updatedColumns[selectedTask.columnIndex].tasks[taskIndex].assignedTo = taskAssignedTo;
      updatedColumns[selectedTask.columnIndex].tasks[taskIndex].deadline = taskDeadline;
      setColumns(updatedColumns);
    }
    setEditDialog(false);
  };

  const handleAddOpen = (columnIndex: number) => {
    setSelectedColumn(columnIndex);
    setTaskTitle("");
    setTaskCreatedBy("");
    setTaskAssignedTo("");
    setTaskDeadline("");
    setAddDialog(true);
  }

  const handleAddTask = () => {
    if (selectedColumn !== null && taskTitle.trim()) {
      const updatedColumns = [...columns];
      const newTask: Task = {
        id: Date.now(), 
        title: taskTitle,
        createdBy: taskCreatedBy,
        assignedTo: taskAssignedTo,
        deadline: taskDeadline
      };
      updatedColumns[selectedColumn].tasks.push(newTask);
      setColumns(updatedColumns);
    }
    setAddDialog(false);
  };

  const handleDeleteOpen = (task: Task, columnIndex: number) => {
    setSelectedTask({ task, columnIndex });
    setDeleteDialog(true);
  };


    const handleDeleteConfirm = () => {
    if (selectedTask) {
      const updatedColumns = [...columns];
      updatedColumns[selectedTask.columnIndex].tasks = updatedColumns[
        selectedTask.columnIndex
      ].tasks.filter((t) => t.id !== selectedTask.task.id);
      setColumns(updatedColumns);
    }
    setDeleteDialog(false);
  };

    const handleMoveNext = (task: Task, columnIndex: number) => {
    if (columnIndex < columns.length - 1) {
      const updatedColumns = [...columns];
      
      updatedColumns[columnIndex].tasks = updatedColumns[columnIndex].tasks.filter(
        (t) => t.id !== task.id
      );
      
      updatedColumns[columnIndex + 1].tasks.push(task);
      setColumns(updatedColumns);
    }
  };

  return (
    <Box sx={{ p: 10, overflowX: "auto" }}>
      <h1>Main Board</h1>
      <Stack direction="row" spacing={3} sx={{ minWidth: "1000px" }}>
        {columns.map((column,columnIndex) => (
          <Paper key={column.title} sx={{ width: 300, p: 2, backgroundColor: "#f4f5f7", borderRadius: 2, flexShrink: 0 }}>
            <h2>{column.title}</h2>
            <IconButton 
                size="small" 
                color="primary"
                onClick={() => handleAddOpen(columnIndex)}
              >
                <AddIcon />
              </IconButton>
            <Stack spacing={2}>
              {column.tasks.map((task) => (
                <Card key={task.id} sx={{ borderRadius: 2, padding: 1, backgroundColor: "white" }}>
                  <CardContent>
                     <Typography variant="body1">{task.title}</Typography>
                     <Typography variant="caption">By: {task.createdBy}</Typography><br />
                     <Typography variant="caption">To: {task.assignedTo}</Typography><br />
                     <Typography variant="caption">Deadline: {task.deadline}</Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary"onClick={() => handleEditOpen(task, columnIndex)}>Edit</Button>
                    <Button size="small" color="error" onClick={() => handleDeleteOpen(task,columnIndex)}>Delete</Button>
                    {column.title !== "Closed" && (
                      <Button size='small' color='success'onClick={() => handleMoveNext(task, columnIndex)}>Next</Button>)}
                  </CardActions>
                  
                </Card>
              ))}
            </Stack>
          </Paper>
        ))}
      </Stack>




      

         <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Delete Task</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedTask?.task.title}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>








     <Dialog open={addDialog} onClose={() => setAddDialog(false)}>
  <DialogTitle>Add New Task</DialogTitle>
  <DialogContent sx={{ minWidth: 400 }}>
    <TextField
      autoFocus
      margin="dense"
      label="Task Title"
      fullWidth
      variant="outlined"
      value={taskTitle}
      onChange={(e) => setTaskTitle(e.target.value)}
    />
    <TextField
      margin="dense"
      label="By Whom"
      fullWidth
      variant="outlined"
      value={taskCreatedBy}
      onChange={(e) => setTaskCreatedBy(e.target.value)}
    />
    <TextField
      margin="dense"
      label="To Whom"
      fullWidth
      variant="outlined"
      value={taskAssignedTo}
      onChange={(e) => setTaskAssignedTo(e.target.value)}
    />
    <TextField
      margin="dense"
      label="Deadline"
      type="date"
      fullWidth
      variant="outlined"
      InputLabelProps={{ shrink: true }}
      value={taskDeadline}
      onChange={(e) => setTaskDeadline(e.target.value)}
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setAddDialog(false)}>Cancel</Button>
    <Button onClick={handleAddTask} variant="contained">
      Add
    </Button>
  </DialogActions>
</Dialog>








       <Dialog open={editDialog} onClose={() => setEditDialog(false)}>
  <DialogTitle>Edit Task</DialogTitle>
  <DialogContent sx={{ minWidth: 400 }}>
    <TextField
      autoFocus
      margin="dense"
      label="Task Title"
      fullWidth
      variant="outlined"
      value={taskTitle}
      onChange={(e) => setTaskTitle(e.target.value)}
    />
    <TextField
      margin="dense"
      label="By Whom"
      fullWidth
      variant="outlined"
      value={taskCreatedBy}
      onChange={(e) => setTaskCreatedBy(e.target.value)}
    />
    <TextField
      margin="dense"
      label="To Whom"
      fullWidth
      variant="outlined"
      value={taskAssignedTo}
      onChange={(e) => setTaskAssignedTo(e.target.value)}
    />
    <TextField
      margin="dense"
      label="Deadline"
      type="date"
      fullWidth
      variant="outlined"
      InputLabelProps={{ shrink: true }}
      value={taskDeadline}
      onChange={(e) => setTaskDeadline(e.target.value)}
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setEditDialog(false)}>Cancel</Button>
    <Button onClick={handleEditSave} variant="contained">
      Save
    </Button>
  </DialogActions>
</Dialog>
    </Box>
  )
}

