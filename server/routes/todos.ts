import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { todosStore } from '../store/todos'

const todos = new Hono()

todos.use('/*', cors())

todos.get('/', (c) => {
  const allTodos = todosStore.getAll()
  return c.json(allTodos)
})

todos.get('/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const todo = todosStore.getById(id)
  
  if (!todo) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  return c.json(todo)
})

todos.post('/', async (c) => {
  try {
    const body = await c.req.json()
    const { text } = body
    
    if (!text || typeof text !== 'string') {
      return c.json({ error: 'Text is required' }, 400)
    }
    
    const newTodo = todosStore.create(text)
    return c.json(newTodo, 201)
  } catch (error) {
    return c.json({ error: 'Invalid request' }, 400)
  }
})

todos.put('/:id', async (c) => {
  const id = parseInt(c.req.param('id'))
  
  try {
    const body = await c.req.json()
    const updatedTodo = todosStore.update(id, body)
    
    if (!updatedTodo) {
      return c.json({ error: 'Todo not found' }, 404)
    }
    
    return c.json(updatedTodo)
  } catch (error) {
    return c.json({ error: 'Invalid request' }, 400)
  }
})

todos.delete('/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const deletedTodo = todosStore.delete(id)
  
  if (!deletedTodo) {
    return c.json({ error: 'Todo not found' }, 404)
  }
  
  return c.json({ message: 'Todo deleted successfully' })
})

export default todos