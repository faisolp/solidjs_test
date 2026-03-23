import { Component, For, Show } from 'solid-js'
import TodoItem from './TodoItem'
import type { Todo } from '../hooks/useTodos'

interface TodoListProps {
  todos: Todo[] | undefined
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
}

const TodoList: Component<TodoListProps> = (props) => {
  return (
    <div class="todo-list">
      <Show when={!props.todos}>
        <div class="todo-loading">Loading...</div>
      </Show>
      
      <Show when={props.todos}>
        <For each={props.todos || []}>
          {(todo) => (
            <TodoItem
              todo={todo}
              onToggle={props.onToggle}
              onDelete={props.onDelete}
            />
          )}
        </For>
        
        <Show when={props.todos && props.todos.length === 0}>
          <div class="todo-empty">
            No todos yet. Add one above!
          </div>
        </Show>
      </Show>
    </div>
  )
}

export default TodoList