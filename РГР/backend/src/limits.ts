import { BadRequestException } from '@nestjs/common'
import { colors } from './model'

export function checkLimit(body: unknown) {
  if (
    !body ||
    typeof body !== 'object' ||
    Object.keys(body).length !== 2 ||
    !('category' in body) ||
    typeof body.category !== 'string' ||
    !Object.hasOwn(colors, body.category)
  ) {
    throw new BadRequestException('Укажите категорию расходов и сумму лимита')
  }
  if (
    !('amount' in body) ||
    typeof body.amount !== 'number' ||
    !Number.isSafeInteger(body.amount) ||
    body.amount <= 0 ||
    body.amount >= 1e12
  ) {
    throw new BadRequestException('Лимит должен составлять от 1 до 999999999999 копеек')
  }
  return { category: body.category, amount: body.amount }
}

export function remaining(limit: number, spent: number) {
  return limit - spent
}
