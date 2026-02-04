// Normalized state structure for better performance
export const initialData = {
  tasks: {
    'task-1': { id: 'task-1', content: 'Design new landing page', priority: 'high' },
    'task-2': { id: 'task-2', content: 'Implement user authentication', priority: 'high' },
    'task-3': { id: 'task-3', content: 'Write API documentation', priority: 'medium' },
    'task-4': { id: 'task-4', content: 'Fix responsive layout bugs', priority: 'medium' },
    'task-5': { id: 'task-5', content: 'Set up CI/CD pipeline', priority: 'low' },
    'task-6': { id: 'task-6', content: 'Code review for PR #123', priority: 'high' },
    'task-7': { id: 'task-7', content: 'Update dependencies', priority: 'low' },
    'task-8': { id: 'task-8', content: 'Optimize database queries', priority: 'medium' },
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'To Do',
      taskIds: ['task-1', 'task-2', 'task-3', 'task-4']
    },
    'column-2': {
      id: 'column-2',
      title: 'In Progress',
      taskIds: ['task-5', 'task-6']
    },
    'column-3': {
      id: 'column-3',
      title: 'Done',
      taskIds: ['task-7', 'task-8']
    }
  },
  columnOrder: ['column-1', 'column-2', 'column-3']
}
