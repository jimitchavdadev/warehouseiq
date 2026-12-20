import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { TaskType } from '@prisma/client';
import { WarehouseService } from './warehouse.service';

@Controller()
export class WarehouseController {
  constructor(private readonly service: WarehouseService) {}

  @Get('health')
  health() {
    return { status: 'ok', service: 'warehouseiq-api' };
  }

  @Get('bins')
  bins() {
    return this.service.getBins();
  }

  @Get('tasks')
  tasks() {
    return this.service.getTasks();
  }

  @Post('scan')
  scan(@Body() body: { barcode: string; delta: number }) {
    return this.service.scanBarcode(body.barcode, body.delta ?? 0);
  }

  @Post('tasks')
  createTask(@Body() body: { type: TaskType; binId: string; skuCode: string; quantity: number; workerName?: string }) {
    return this.service.createTask(body);
  }

  @Patch('tasks/:id/complete')
  completeTask(@Param('id') id: string) {
    return this.service.completeTask(id);
  }
}
