import { Injectable, NotFoundException, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { PrismaClient, TaskStatus } from '@prisma/client';
import Redis from 'ioredis';
import { CreateTaskDto } from './warehouse.dto';

@Injectable()
export class WarehouseService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private redis: Redis | null = null;

  async onModuleInit() {
    await this.$connect();
    await this.seedIfEmpty();
    const redisUrl = process.env.REDIS_URL ?? 'redis://127.0.0.1:6463';
    this.redis = new Redis(redisUrl, { maxRetriesPerRequest: 1, lazyConnect: true });
    await this.redis.connect().catch(() => undefined);
  }

  async onModuleDestroy() {
    if (this.redis) {
      await this.redis.quit().catch(() => undefined);
      this.redis.disconnect();
    }
    await this.$disconnect();
  }

  async health() {
    await this.$queryRaw`SELECT 1`;
    let redisStatus = 'unavailable';
    if (this.redis) {
      redisStatus = await this.redis.ping().catch(() => 'error');
    }
    return { status: 'ok', service: 'warehouseiq-api', postgres: 'ok', redis: redisStatus };
  }

  private async seedIfEmpty() {
    if ((await this.binLocation.count()) > 0) return;
    const b1 = await this.binLocation.create({ data: { code: 'A-01-01-1', zone: 'A', aisle: 1, rack: 1, level: 1, capacity: 500 } });
    const b2 = await this.binLocation.create({ data: { code: 'A-02-03-2', zone: 'A', aisle: 2, rack: 3, level: 2, capacity: 400 } });
    const b3 = await this.binLocation.create({ data: { code: 'B-01-02-1', zone: 'B', aisle: 1, rack: 2, level: 1, capacity: 600 } });

    await this.binStock.createMany({
      data: [
        { binId: b1.id, skuCode: 'SKU-1001', skuName: 'Thermal Label Roll 4x6', barcode: 'BC-1001-A', quantity: 240 },
        { binId: b2.id, skuCode: 'SKU-2040', skuName: 'RFID Pallet Tag (Pack 50)', barcode: 'BC-2040-B', quantity: 115 },
        { binId: b3.id, skuCode: 'SKU-3099', skuName: 'Heavy-Duty Stretch Wrap', barcode: 'BC-3099-C', quantity: 80 },
      ],
    });

    await this.warehouseTask.createMany({
      data: [
        { taskCode: 'TSK-101', type: 'PICKING', status: 'QUEUED', binId: b1.id, skuCode: 'SKU-1001', quantity: 20, priority: 1 },
        { taskCode: 'TSK-102', type: 'PUT_AWAY', status: 'IN_PROGRESS', binId: b2.id, skuCode: 'SKU-2040', quantity: 15, workerName: 'Alex Rivera', priority: 2 },
        { taskCode: 'TSK-103', type: 'CYCLE_COUNT', status: 'QUEUED', binId: b3.id, skuCode: 'SKU-3099', quantity: 80, priority: 3 },
      ],
    });
  }

  getBins() {
    return this.binLocation.findMany({ include: { stock: true }, orderBy: [{ aisle: 'asc' }, { rack: 'asc' }] });
  }

  getTasks() {
    return this.warehouseTask.findMany({ include: { bin: true }, orderBy: [{ priority: 'asc' }, { createdAt: 'desc' }] });
  }

  async scanBarcode(barcode: string, delta: number) {
    const stock = await this.binStock.findUnique({ where: { barcode }, include: { bin: true } });
    if (!stock) throw new NotFoundException(`Barcode ${barcode} not found`);
    const nextQty = Math.max(0, stock.quantity + delta);
    return this.binStock.update({ where: { id: stock.id }, data: { quantity: nextQty }, include: { bin: true } });
  }

  async createTask(data: CreateTaskDto) {
    const bin = await this.binLocation.findUnique({ where: { id: data.binId } });
    if (!bin) throw new NotFoundException('Bin location not found');
    return this.warehouseTask.create({
      data: {
        ...data,
        taskCode: `TSK-${randomBytes(3).toString('hex').toUpperCase()}`,
        status: 'QUEUED',
      },
      include: { bin: true },
    });
  }

  async completeTask(id: string) {
    const task = await this.warehouseTask.findUnique({ where: { id } });
    if (!task) throw new NotFoundException('Warehouse task not found');
    return this.warehouseTask.update({
      where: { id },
      data: { status: TaskStatus.COMPLETED, completedAt: new Date() },
      include: { bin: true },
    });
  }
}
