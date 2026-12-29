import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Module,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common'
import { Ledger } from './ledger'

@Controller('api/transactions')
class TransactionsController {
  constructor(private readonly ledger: Ledger) {}

  @Get()
  list() {
    return this.ledger.all()
  }

  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.ledger.one(id)
  }

  @Post()
  add(@Body() body: unknown) {
    return this.ledger.add(body)
  }

  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.ledger.update(id, body, false)
  }

  @Patch(':id')
  patch(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.ledger.update(id, body, true)
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.ledger.remove(id)
  }
}

@Controller('api/limits')
class LimitsController {
  constructor(private readonly ledger: Ledger) {}

  @Get()
  list() {
    return this.ledger.limits()
  }

  @Put()
  save(@Body() body: unknown) {
    return this.ledger.setLimit(body)
  }
}

@Module({ controllers: [TransactionsController, LimitsController], providers: [Ledger] })
export class AppModule {}
