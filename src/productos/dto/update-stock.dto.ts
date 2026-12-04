import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class UpdateStockDto {
  @ApiProperty({
    description: 'Nuevo valor de stock del producto',
    example: 25,
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  stock: number;
}
