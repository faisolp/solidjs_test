import { createResource, createSignal } from 'solid-js'

export interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: string
}

const API_BASE = '/api/todos'

export function useTodos() {
  const [todos, { refetch }] = createResource(async () => {
    const response = await fetch(API_BASE)
    if (!response.ok) throw new Error('Failed to fetch todos')
    return response.json() as Promise<Todo[]>
  })

  const createTodo = async (text: string) => {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    if (!response.ok) throw new Error('Failed to create todo')
    await refetch()
  }

  const toggleTodo = async (id: number, completed: boolean) => {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    })
    if (!response.ok) throw new Error('Failed to update todo')
    await refetch()
  }

  const deleteTodo = async (id: number) => {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to delete todo')
    await refetch()
  }

  return {
    todos,
    createTodo,
    toggleTodo,
    deleteTodo,
    refetch
  }
}