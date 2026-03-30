import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Companies } from '../companies/companies.entity'

@Entity({
  name: 'company_media',
  schema: 'ferry_company',
  comment: 'Stores company media records linked to existing companies',
})
@Index('idx_company_media_company_site_type', ['companyId', 'site', 'type'])
export class CompanyMedia {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({ example: 42 })
  @Column({
    name: 'company_id',
    type: 'integer',
    comment: 'Foreign key to ferry_company.companies.id',
  })
    companyId: number

  @ManyToOne(() => Companies, (company) => company.id, {
    onDelete: 'CASCADE',
  })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'id' }])
    company?: Companies

  @ApiProperty({ example: 'greeka' })
  @Column({
    type: 'varchar',
    length: 100,
    comment: 'Website/site identifier',
  })
    site: string

  @ApiProperty({ example: 'main' })
  @Column({
    type: 'varchar',
    length: 20,
    comment: 'Allowed values: main, logo, gallery',
  })
    type: 'main' | 'logo' | 'gallery'

  @ApiProperty({ example: 'company-media/42/greeka/main/abc123.jpg' })
  @Column({
    name: 'file_path',
    type: 'text',
    comment: 'Relative file path under the service public directory',
  })
    filePath: string

  @ApiPropertyOptional({ example: { en: 'Main image', el: 'Κύρια εικόνα', it: 'Immagine principale' } })
  @Column({
    type: 'jsonb',
    default: () => "'{}'::jsonb",
    comment: 'Localized alt text keyed by locale code',
  })
    alt?: Record<string, string>

  @ApiPropertyOptional()
  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
    createdAt?: Date
}
