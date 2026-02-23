"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Box,
  Stack,
  Chip,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useWorkItemsService } from "@/services/todo.services";

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

export default function WorkItemsPage() {
  const { getTodos ,writeTodo} = useWorkItemsService();

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTodos();
        setTodos(data.todos);
      } catch (err) {
        console.error("Error fetching todos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

const handleSubmit = async () => {
  if (!newTodo.trim()) return;

  try {
    const payload = {
      todo: newTodo, // ✅ correct value
      completed: false,
      userId: 5,
    };

    const response = await writeTodo(payload);

    // ✅ Update UI immediately
    setTodos((prev) => [...prev, response]);

    setNewTodo("");
    setOpen(false);
  } catch (err) {
    console.error("Error creating todo:", err);
  }
};
  return (
    <Container sx={{ mt: 4, position: "relative" }}>
      <Stack spacing={2}>
        <Typography variant="h4">Todo List</Typography>

        {loading && (
          <Box display="flex" justifyContent="center" mt={4} minWidth="100%">
            <CircularProgress />
          </Box>
        )}

        {!loading &&
          todos.map((todo) => (
            <Card key={todo.id} elevation={2}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography variant="h6">
                    {todo.todo}
                  </Typography>

                  <Stack direction="row" spacing={1}>
                    <Chip
                      label={todo.completed ? "Completed" : "Pending"}
                      color={todo.completed ? "success" : "warning"}
                      size="small"
                    />
                    <Chip
                      label={`User ID: ${todo.userId}`}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
      </Stack>

      {/* Floating Add Button */}
      <Fab
        color="primary"
        sx={{ position: "fixed", bottom: 24, right: 24 }}
        onClick={() => setOpen(true)}
      >
        <AddIcon />
      </Fab>

      {/* Add Todo Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Todo</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Todo"
            variant="outlined"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}