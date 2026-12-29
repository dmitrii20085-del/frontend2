import { checkLimit, remaining } from './limits'
import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common'
import { DatabaseSync } from 'node:sqlite'
import { examples } from './examples'
import { validDraft, isTransaction } from './model'

function fields(body: unknown) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    !Object.keys(body).length ||
    Object.keys(body).some((key) => !['title', 'amount', 'category'].includes(key))
  ) {
    throw new BadRequestException('Передайте только поля title, amount и category')
  }
  return body
}

function draft(body: unknown) {
  if (!validDraft(body)) {
    throw new BadRequestException(
      'Укажите название до 60 символов, ненулевую сумму в целых копейках и подходящую категорию',
    )
  }
  return { ...body, title: body.title.trim() }
}

@Injectable()
export class Ledger {
  private db = new DatabaseSync(process.env.FINANCE_DB ?? 'finance.sqlite')

  constructor() {
    this.db.exec(
      'CREATE TABLE IF NOT EXISTS limits (category TEXT PRIMARY KEY, amount INTEGER NOT NULL CHECK(amount > 0)) STRICT',
    )
    this.db.exec(
      'CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, category TEXT NOT NULL, amount INTEGER NOT NULL) STRICT',
    )
    if (!this.db.prepare("SELECT 1 FROM sqlite_sequence WHERE name='transactions'").get()) {
      for (const { title, amount, category } of examples) this.add({ title, amount, category })
    }
  }

  close() {
    if (this.db.isOpen) this.db.close()
  }

  onModuleDestroy() {
    this.close()
  }

  private run<T>(operation: string, action: () => T): T {
    try {
      return action()
    } catch (error) {
      if (error instanceof HttpException) throw error
      throw new InternalServerErrorException('Не удалось ' + operation)
    }
  }

  setLimit(body: unknown) {
    const { category, amount } = checkLimit(body)
    return this.run('сохранить лимит', () => {
      this.db
        .prepare(
          `
        INSERT INTO limits(category, amount) VALUES (?, ?)
        ON CONFLICT(category) DO UPDATE SET amount = excluded.amount
      `,
        )
        .run(category, amount)
      return { category, amount }
    })
  }

  limits() {
    return this.run('загрузить лимиты', () => {
      const rows = this.db
        .prepare(
          `
        SELECT l.category, l.amount, COALESCE(-SUM(t.amount), 0) AS spent
        FROM limits l LEFT JOIN transactions t
          ON t.category = l.category AND t.amount < 0
        GROUP BY l.category ORDER BY l.category
      `,
        )
        .all()
      return rows.map(({ category, amount, spent }) => {
        if (typeof amount !== 'number' || typeof spent !== 'number') throw new Error('Invalid totals')
        return { category, amount, remaining: remaining(amount, spent) }
      })
    })
  }

  all() {
    return this.run('получить список операций', () =>
      this.db.prepare('SELECT * FROM transactions ORDER BY id DESC').all(),
    )
  }

  one(id: number) {
    return this.run('прочитать операцию', () => {
      const row = this.db.prepare('SELECT * FROM transactions WHERE id = ?').get(id)
      if (!row) throw new NotFoundException('Операция не найдена')
      if (!isTransaction(row)) throw new Error('Invalid row')
      return row
    })
  }

  add(body: unknown) {
    const { title, amount, category } = draft(fields(body))
    return this.run('добавить операцию', () => {
      const result = this.db
        .prepare('INSERT INTO transactions(title, amount, category) VALUES (?, ?, ?)')
        .run(title, amount, category)
      return this.one(Number(result.lastInsertRowid))
    })
  }

  update(id: number, body: unknown, partial: boolean) {
    const current = this.one(id)
    const changes = fields(body)
    const { title, amount, category } = draft(partial ? { ...current, ...changes } : changes)
    return this.run('обновить операцию', () => {
      this.db
        .prepare('UPDATE transactions SET title=?, amount=?, category=? WHERE id=?')
        .run(title, amount, category, id)
      return this.one(id)
    })
  }

  remove(id: number) {
    this.run('удалить операцию', () => {
      const result = this.db.prepare('DELETE FROM transactions WHERE id=?').run(id)
      if (!result.changes) throw new NotFoundException('Операция не найдена')
    })
  }
}
