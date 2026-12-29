import { examples } from './examples.js'
import { validDraft } from './src/entities/transaction/model/index.js'

let items = [...examples]
let nextId = items.length + 1

export function transactions(method, id, body) {
  if (method === 'GET' && !id) return { status: 200, data: items }
  if (method === 'POST' && !id && validDraft(body)) {
    const { title, amount, category } = body
    const item = { id: nextId++, title, amount, category }
    items.unshift(item)
    return { status: 201, data: item }
  }
  if (method === 'DELETE' && id) {
    const before = items.length
    items = items.filter((item) => String(item.id) !== id)
    if (items.length < before) return { status: 204 }
    return { status: 404, data: { message: 'Операция не найдена' } }
  }
  return { status: 400, data: { message: 'Проверьте название, сумму и категорию' } }
}

export function configureServer(server) {
  server.middlewares.use('/api/transactions', async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    let raw = ''
    for await (const chunk of req.setEncoding('utf8')) {
      raw += chunk
      if (raw.length > 4096) return res.writeHead(413).end()
    }
    try {
      const result = transactions(req.method, req.url.slice(1), raw ? JSON.parse(raw) : null)
      res.writeHead(result.status).end(JSON.stringify(result.data))
    } catch {
      res.writeHead(400).end(JSON.stringify({ message: 'Некорректный JSON' }))
    }
  })
}
