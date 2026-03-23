import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import todos from './routes/todos'

const app = new Hono()

app.use('/*', cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.get('/', (c) => {
  return c.text('SolidJS Todo API')
})

app.route('/api/todos', todos)

const port = 3001
console.log(`Server is running on http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})