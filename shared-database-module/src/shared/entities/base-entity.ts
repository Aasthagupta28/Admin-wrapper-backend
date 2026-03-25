import { ApiPropertyOptional } from '@nestjs/swagger'
import { Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

export class BaseEntity {
  @ApiPropertyOptional()
  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date | string

  @ApiPropertyOptional({ example: 1 })
  @Column({ type: 'bigint', nullable: true })
    created_by?: number | null | string

  @ApiPropertyOptional()
  @UpdateDateColumn({ type: 'timestamp' })
    updated_datetime?: Date | string

  @ApiPropertyOptional({ example: 1 })
  @Column({ type: 'bigint', nullable: true })
    updated_by?: number | null | string
}
