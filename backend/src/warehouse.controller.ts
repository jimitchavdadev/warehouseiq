import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateTaskDto, ScanBarcodeDto } from './warehouse.dto';
import { WarehouseService } from './warehouse.service';

@Controller()
export class WarehouseController {
  constructor(private readonly service: WarehouseService) {}

  @Get('health')
  health() {
    return this.service.health();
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
  scan(@Body() body: ScanBarcodeDto) {
    return this.service.scanBarcode(body.barcode, body.delta);
  }

  @Post('tasks')
  createTask(@Body() body: CreateTaskDto) {
    return this.service.createTask(body);
  }

  @Patch('tasks/:id/complete')
  completeTask(@Param('id') id: string) {
    return this.service.completeTask(id);
  }
}
