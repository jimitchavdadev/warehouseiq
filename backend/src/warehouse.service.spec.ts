import { NotFoundException } from '@nestjs/common';
import { WarehouseService } from './warehouse.service';

describe('WarehouseService', () => {
  it('computes non-negative stock on barcode scan', async () => {
    const svc = new WarehouseService();
    (svc as any).binStock = {
      findUnique: jest.fn().mockResolvedValue({ id: 's1', quantity: 10 }),
      update: jest.fn().mockImplementation(({ data }) => Promise.resolve({ id: 's1', quantity: data.quantity })),
    };
    const res = await svc.scanBarcode('BC-1001-A', -15);
    expect(res.quantity).toBe(0);
  });

  it('throws NotFoundException for unknown barcode or missing task', async () => {
    const svc = new WarehouseService();
    (svc as any).binStock = { findUnique: jest.fn().mockResolvedValue(null) };
    (svc as any).warehouseTask = { findUnique: jest.fn().mockResolvedValue(null) };
    await expect(svc.scanBarcode('MISSING', -1)).rejects.toThrow(NotFoundException);
    await expect(svc.completeTask('missing-id')).rejects.toThrow(NotFoundException);
  });
});
