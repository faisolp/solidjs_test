import { Component } from 'solid-js'
import type { Todo } from '../hooks/useTodos'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
}

const TodoItem: Component<TodoItemProps> = (props) => {
  const handleToggle = () => {
    props.onToggle(props.todo.id, !props.todo.completed)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this todo?')) {
      props.onDelete(props.todo.id)
    }
  }

  return (
    <div class={`todo-item ${props.todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={props.todo.completed}
        onChange={handleToggle}
        class="todo-checkbox"
      />
      <span class="todo-text">{props.todo.text}</span>
      <button onClick={handleDelete} class="todo-delete">
        ×
      </button>
    </div>
  )
}

export default TodoItem