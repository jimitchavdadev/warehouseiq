import { TaskType } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class ScanBarcodeDto {
  @IsString()
  @MinLength(2)
  barcode!: string;

  @IsInt()
  delta!: number;
}

export class CreateTaskDto {
  @IsEnum(TaskType)
  type!: TaskType;

  @IsString()
  @MinLength(1)
  binId!: string;

  @IsString()
  @MinLength(2)
  skuCode!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsString()
  @IsOptional()
  workerName?: string;
}
