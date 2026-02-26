'use client'

import { Box, Button, Card, CardActions, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper, Stack, TextField, Typography } from '@mui/material'
import React, { useState , useCallback} from 'react'
import AddIcon from '@mui/icons-material/Add';


import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import {
  addTask,
  deleteTask,
  updateTask,
  moveNext,
} from "@/features/tasks/tasksSlice";
import { SearchBox } from '../Searchbar/SearchBox';


type Task = {
  id: number;
  title: string;
  createdBy: string;
  assignedTo: string;
  deadline: string;
}


const statuses = [
  { title: "New", key: "new" },
  { title: "Active", key: "active" },
  { title: "Ready for Testing", key: "ready" },
  { title: "Closed", key: "closed" },
];

export const MainBoard = () => {

 const dispatch = useDispatch();
const tasks = useSelector(
  (state: RootState) => state.tasks.list
);



  const [editDialog, setEditDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [addDialog, setAddDialog] = useState(false);
 const [selectedTask,setSelectedTask] = useState<Task | null>(null);
  const [selectedStatus,setSelectedStatus] = useState<string | null>(null);
  const [taskTitle, setTaskTitle] = useState("");
const [taskCreatedBy, setTaskCreatedBy] = useState("");
const [taskAssignedTo, setTaskAssignedTo] = useState("");
const [taskDeadline, setTaskDeadline] = useState("");


  const handleEditOpen = useCallback((task: Task) => {
    setSelectedTask(task);
    setTaskTitle(task.title);
    setTaskCreatedBy(task.createdBy);
    setTaskAssignedTo(task.assignedTo);
    setTaskDeadline(task.deadline);
    setEditDialog(true);
  }, []);

  const handleEditSave = useCallback(() => {
    if (!selectedTask) return;
    dispatch(
      updateTask({
        ...selectedTask,
        title: taskTitle,
        createdBy: taskCreatedBy,
        assignedTo: taskAssignedTo,
        deadline: taskDeadline,
      })
    );
    setEditDialog(false);
  }, [selectedTask, taskTitle, taskCreatedBy, taskAssignedTo, taskDeadline, dispatch]);


  const handleAddOpen = (status: string) => {
  setSelectedStatus(status);
  setTaskTitle("");
  setTaskCreatedBy("");
  setTaskAssignedTo("");
  setTaskDeadline("");
  setAddDialog(true);
};

const handleAddTask = () => {
  if (!selectedStatus || !taskTitle.trim()) return;

  dispatch(
    addTask({
      id: Date.now(),
      title: taskTitle,
      createdBy: taskCreatedBy,
      assignedTo: taskAssignedTo,
      deadline: taskDeadline,
      status: selectedStatus as any,
    })
  );

  setAddDialog(false);
};
 const handleDeleteOpen = (task: Task) => {
  setSelectedTask(task);
  setDeleteDialog(true);
};

const handleDeleteConfirm = () => {
  if (!selectedTask) return;

  dispatch(deleteTask(selectedTask.id));
  setDeleteDialog(false);
};



  return (
    <Box sx={{ p: 10, overflowX: "auto" }}>
      <h1>Main Board</h1>
      
      <Stack direction="row" spacing={3} sx={{ minWidth: "1000px" }}>
       {statuses.map((column) => {
  const columnTasks = tasks.filter(
    (t) => t.status === column.key
  );

  return (
    <Paper
      key={column.key}
      sx={{
        width: 300,
        p: 2,
        backgroundColor: "#f4f5f7",
        borderRadius: 2,
        flexShrink: 0,
      }}
    >
      <h2>{column.title}</h2>

      <IconButton
        size="small"
        color="primary"
        onClick={() => handleAddOpen(column.key)}
      >
        <AddIcon />
      </IconButton>

      <Stack spacing={2}>
        {columnTasks.map((task) => (
          <Card key={task.id} sx={{ borderRadius: 2, p: 1 }}>
            <CardContent>
              <Typography>{task.title}</Typography>
              <Typography variant="caption">
                By: {task.createdBy}
              </Typography>
              <br />
              <Typography variant="caption">
                To: {task.assignedTo}
              </Typography>
              <br />
              <Typography variant="caption">
                Deadline: {task.deadline}
              </Typography>
            </CardContent>

            <CardActions>
              <Button
                size="small"
                onClick={() => handleEditOpen(task)}
              >
                Edit
              </Button>

              <Button
                size="small"
                color="error"
                onClick={() => handleDeleteOpen(task)}
              >
                Delete
              </Button>

              {column.key !== "closed" && (
                <Button
                  size="small"
                  color="success"
                  onClick={() => dispatch(moveNext(task.id))}
                >
                  Next
                </Button>
              )}
            </CardActions>
          </Card>
        ))}
      </Stack>
    </Paper>
  );
})}
      </Stack>




      

         <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Delete Task</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedTask?.title}"?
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

