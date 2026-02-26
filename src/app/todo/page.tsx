"use client";
import { useEffect, useState, useMemo, useCallback, memo, useRef } from "react";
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
import { SearchBox } from "../../components/Searchbar/SearchBox";

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};


const TodoList = memo(({ todos }: { todos: Todo[] }) => {
  if (todos.length === 0) {
    return (
      <Card elevation={2}>
        <CardContent>
          <Typography variant="body1" color="text.secondary" textAlign="center">
            No todos found
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {todos.map((todo) => (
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
    </>
  );
});



export default function WorkItemsPage() {
  const { getTodos, writeTodo } = useWorkItemsService();

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const [inputValue, setInputValue] = useState(""); 
  const [searchQuery, setSearchQuery] = useState(""); 
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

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
  }, [getTodos]);

  
  const filteredTodos = useMemo(() => {
    if (!searchQuery.trim()) {
      return todos;
    }

    const lowerQuery = searchQuery.toLowerCase();
    return todos.filter((todo) =>
      todo.todo.toLowerCase().includes(lowerQuery)
    );
  }, [todos, searchQuery]);

  
  const handleSearchChange = useCallback((value: string) => {
    setInputValue(value); 

    
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    
    debounceTimer.current = setTimeout(() => {
      setSearchQuery(value); 
    }, 100);
  }, []);
  
  const handleSubmit = useCallback(async () => {
    if (!newTodo.trim()) return;

    
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    try {
      const payload = {
        todo: newTodo,
        completed: false,
        userId: 5,
      };

      const response = await writeTodo(payload);
      setTodos((prev) => [...prev, payload]);
      console.log("Todo created:", response);
      console.log("Response type:", typeof response);
      setInputValue("");
      setSearchQuery("");
      setNewTodo("");
      setOpen(false);
    } catch (err) {
      console.error("Error creating todo:", err);
    }
  }, [newTodo, writeTodo]);

  
  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => setOpen(false);
  return (
    <Container sx={{ mt: 10, position: "relative" }}>
      <Stack spacing={2}>
        <Typography variant="h4">Todo List</Typography>

        <SearchBox
          value={inputValue}
          onChange={handleSearchChange}
          placeholder="Search todos..."
        />

        {loading && (
          <Box display="flex" justifyContent="center" mt={4} minWidth="100%">
            <CircularProgress />
          </Box>
        )}

        {!loading && (
          <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary">
              Showing {filteredTodos.length} of {todos.length} todos
            </Typography>
            <TodoList todos={filteredTodos} />
          </Stack>
        )}
      </Stack>

    
      <Fab
        color="primary"
        sx={{ position: "fixed", bottom: 24, right: 24 }}
        onClick={handleOpenDialog}
      >
        <AddIcon />
      </Fab>

     
      <Dialog open={open} onClose={handleCloseDialog}>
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
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}