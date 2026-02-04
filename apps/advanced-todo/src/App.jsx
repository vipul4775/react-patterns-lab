import { useState, useCallback, useMemo } from 'react'
import { Box, Container, Typography, Paper, Button, Chip } from '@mui/material'
import UndoIcon from '@mui/icons-material/Undo'
import RedoIcon from '@mui/icons-material/Redo'
import TodoInput from './components/TodoInput'
import TodoFilters from './components/TodoFilters'
import TodoList from './components/TodoList'
import { useTodoHistory } from './hooks/useTodoHistory'
import { useLocalStorage, getFromLocalStorage } from './hooks/useLocalStorage'

function App() {
  const initialTodos = getFromLocalStorage('todos', [])
  
  const {
    state: todos,
    setState: setTodos,
    undo,
    redo,
    canUndo,
    canRedo
  } = useTodoHistory(initialTodos)

  const [filter, setFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  // Persist to localStorage
  useLocalStorage('todos', todos)

  const addTodo = useCallback((todoData) => {
    const newTodo = {
      id: Date.now(),
      text: todoData.text,
      priority: todoData.priority,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([...todos, newTodo])
  }, [todos, setTodos])

  const toggleTodo = useCallback((id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [todos, setTodos])

  const deleteTodo = useCallback((id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }, [todos, setTodos])

  // Memoized filtered todos to optimize re-renders
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      // Status filter
      if (filter === 'active' && todo.completed) return false
      if (filter === 'completed' && !todo.completed) return false
      
      // Priority filter
      if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false
      
      return true
    })
  }, [todos, filter, priorityFilter])

  const stats = useMemo(() => {
    const total = todos.length
    const completed = todos.filter(t => t.completed).length
    const active = total - completed
    return { total, completed, active }
  }, [todos])

  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2 }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ fontSize: '2.5rem', mb: 1 }}>
            Advanced Todo App
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            With Undo/Redo, Filters & Local Storage
          </Typography>
        </Box>

        <Paper
          sx={{
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              p: 3,
              backgroundColor: '#f8f9fa',
              borderBottom: '1px solid #e9ecef',
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                onClick={undo}
                disabled={!canUndo}
                startIcon={<UndoIcon />}
                variant="contained"
                sx={{
                  backgroundColor: '#6c757d',
                  '&:hover': {
                    backgroundColor: '#5a6268',
                  },
                  '&:disabled': {
                    opacity: 0.5,
                  },
                }}
              >
                Undo
              </Button>
              <Button
                onClick={redo}
                disabled={!canRedo}
                startIcon={<RedoIcon />}
                variant="contained"
                sx={{
                  backgroundColor: '#6c757d',
                  '&:hover': {
                    backgroundColor: '#5a6268',
                  },
                  '&:disabled': {
                    opacity: 0.5,
                  },
                }}
              >
                Redo
              </Button>
            </Box>

            <Box sx={{ marginLeft: 'auto', display: 'flex', gap: 2, fontSize: '0.9rem', color: '#666' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2">Total:</Typography>
                <Chip
                  label={stats.total}
                  size="small"
                  sx={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    fontWeight: 600,
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2">Active:</Typography>
                <Chip
                  label={stats.active}
                  size="small"
                  sx={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    fontWeight: 600,
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2">Done:</Typography>
                <Chip
                  label={stats.completed}
                  size="small"
                  sx={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Box>
          </Box>

          <TodoInput onAdd={addTodo} />
          
          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </Paper>
      </Container>
    </Box>
  )
}

export default App
