import { useState, useCallback, useMemo } from 'react'
import { Box, Typography, Paper, Chip } from '@mui/material'
import Column from './Column'
import { initialData } from '../utils/initialData'

function Board() {
  const [data, setData] = useState(initialData)
  const [draggedTaskId, setDraggedTaskId] = useState(null)
  const [draggedOverColumnId, setDraggedOverColumnId] = useState(null)

  const handleDragStart = useCallback((taskId) => {
    setDraggedTaskId(taskId)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggedTaskId(null)
    setDraggedOverColumnId(null)
  }, [])

  const handleDragOver = useCallback((columnId) => {
    setDraggedOverColumnId(columnId)
  }, [])

  const handleDrop = useCallback((destinationColumnId) => {
    if (!draggedTaskId) return

    setData(prevData => {
      const sourceColumn = Object.values(prevData.columns).find(col =>
        col.taskIds.includes(draggedTaskId)
      )

      if (!sourceColumn) return prevData

      const destinationColumn = prevData.columns[destinationColumnId]

      if (sourceColumn.id === destinationColumn.id) {
        return prevData
      }

      const newSourceTaskIds = sourceColumn.taskIds.filter(
        id => id !== draggedTaskId
      )

      const newDestinationTaskIds = [
        ...destinationColumn.taskIds,
        draggedTaskId
      ]

      return {
        ...prevData,
        columns: {
          ...prevData.columns,
          [sourceColumn.id]: {
            ...sourceColumn,
            taskIds: newSourceTaskIds
          },
          [destinationColumn.id]: {
            ...destinationColumn,
            taskIds: newDestinationTaskIds
          }
        }
      }
    })

    setDraggedTaskId(null)
    setDraggedOverColumnId(null)
  }, [draggedTaskId])

  const columnsData = useMemo(() => {
    return data.columnOrder.map(columnId => {
      const column = data.columns[columnId]
      const tasks = column.taskIds.map(taskId => data.tasks[taskId])
      return { column, tasks }
    })
  }, [data])

  const stats = useMemo(() => {
    const totalTasks = Object.keys(data.tasks).length
    const todoTasks = data.columns['column-1'].taskIds.length
    const inProgressTasks = data.columns['column-2'].taskIds.length
    const doneTasks = data.columns['column-3'].taskIds.length

    return { totalTasks, todoTasks, inProgressTasks, doneTasks }
  }, [data])

  return (
    <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)', backgroundColor: 'white' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" sx={{ color: '#333', fontWeight: 600 }}>
          Task Board
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {[
            { label: 'Total', value: stats.totalTasks, color: '#667eea' },
            { label: 'To Do', value: stats.todoTasks, color: '#3b82f6' },
            { label: 'In Progress', value: stats.inProgressTasks, color: '#f59e0b' },
            { label: 'Done', value: stats.doneTasks, color: '#10b981' },
          ].map((stat) => (
            <Box key={stat.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                {stat.label}:
              </Typography>
              <Chip
                label={stat.value}
                size="small"
                sx={{
                  backgroundColor: stat.color,
                  color: 'white',
                  fontWeight: 600,
                  minWidth: 32,
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
        {columnsData.map(({ column, tasks }) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            isDraggingOver={draggedOverColumnId === column.id}
          />
        ))}
      </Box>
    </Paper>
  )
}

export default Board
