import { Component, createSignal } from 'solid-js'

interface TodoFormProps {
  onSubmit: (text: string) => void
  loading?: boolean
}

const TodoForm: Component<TodoFormProps> = (props) => {
  const [text, setText] = createSignal('')

  const handleSubmit = (e: Event) => {
    e.preventDefault()
    const todoText = text().trim()
    if (todoText && !props.loading) {
      props.onSubmit(todoText)
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} class="todo-form">
      <input
        type="text"
        value={text()}
        onInput={(e) => setText(e.currentTarget.value)}
        placeholder="Add a new todo..."
        class="todo-input"
        disabled={props.loading}
      />
      <button 
        type="submit" 
        class="todo-submit"
        disabled={!text().trim() || props.loading}
      >
        Add
      </button>
    </form>
  )
}

export default TodoForm