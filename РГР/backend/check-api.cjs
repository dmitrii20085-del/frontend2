const { NestFactory } = require('@nestjs/core')
const { AppModule } = require('./dist/app.js')
const { Ledger } = require('./dist/ledger.js')
const { IncomingMessage, ServerResponse } = require('node:http')
const { Socket } = require('node:net')
const assert = require('node:assert/strict')
process.env.FINANCE_DB = ':memory:'
async function check() {
  const app = await NestFactory.create(AppModule, { logger: false, abortOnError: false })
  await app.init()
  async function send(method, path, body, status = 200) {
    const text = body ? JSON.stringify(body) : ''
    const req = new IncomingMessage(new Socket())
    req.method = method
    req.url = '/api/' + path
    req.headers = {
      'content-type': 'application/json',
      'content-length': String(Buffer.byteLength(text)),
    }
    req.push(Buffer.from(text))
    req.push(null)
    const res = new ServerResponse(req)
    const output = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Нет ответа от NestJS')), 3000)
      res.end = (data) => {
        clearTimeout(timer)
        resolve(data?.toString())
        return res
      }
      app.getHttpServer().emit('request', req, res)
    })
    console.log(method, path, res.statusCode, output)
    assert.equal(res.statusCode, status)
    return output ? JSON.parse(output) : undefined
  }
  const base = 'transactions'
  const draft = { title: 'Кофе', amount: -10000, category: 'Кафе' }
  const item = await send('POST', base, draft, 201)
  const path = base + '/' + item.id
  assert.deepEqual(await send('GET', path), item)
  await send('PUT', path, { ...draft, amount: -12000 })
  assert.equal((await send('GET', path)).amount, -12000)
  await send('PATCH', path, { title: 'Чай' })
  assert.equal((await send('GET', path)).title, 'Чай')
  await send('PATCH', path, { amount: 0 }, 400)
  await send('DELETE', path, null, 204)
  await send('GET', path, null, 404)
  {
    await send('PUT', 'limits', { category: 'Кафе', amount: 90000 })
    assert.equal((await send('GET', 'limits'))[0].remaining, 5000)
    await send('PUT', 'limits', { category: 'Кафе', amount: 50000 })
    assert.equal((await send('GET', 'limits'))[0].remaining, -35000)
  }
  app.get(Ledger).close()
  assert.equal((await send('GET', base, null, 500)).message, 'Не удалось получить список операций')
  await app.close()
  console.log('HTTP adapter OK')
}
check().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
