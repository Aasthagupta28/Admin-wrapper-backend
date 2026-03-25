import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Websites } from '../websites/websites.entity'

@Entity({
  name: 'email_templates',
  schema: 'ferry_notification',
  comment: 'Store Email templates'
})
export class EmailTemplates extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn({ comment: 'Primary key column' })
    id: number

  @Column({
    type: 'varchar',
    length: 500,
    unique: true,
    nullable: true,
    comment: 'Template name'
  })
    name?: string | null

  @Column({
    type: 'varchar',
    length: 1000,
    nullable: true,
    comment: 'Subject of the Email template'
  })
    subject?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Content of the Email template'
  })
    content?: string | null

  @Column({
    type: 'boolean',
    default: true,
    comment: 'Whether the template is active'
  })
    is_active: boolean

  @Column({ type: 'boolean', default: false, nullable: false, comment: 'Whether the template is specific to a customer tourist notification' })
    is_tourist_custom_notification: boolean

  @Column({ type: 'boolean', default: false, nullable: false, comment: 'Whether the template is specific to a cron job' })
    is_cron_specific: boolean

  @Column({ type: 'boolean', default: false, nullable: false, comment: 'Whether the template is specific to a website' })
    is_website_specific: boolean

  @Column({ type: 'int', nullable: true })
    website_id?: number | null

  // WEBSITE
  @ManyToOne(() => Websites, (website) => website.id, {
    onDelete: 'SET NULL'
  })
  @JoinColumn([{ name: 'website_id', referencedColumnName: 'id' }])
    website?: Websites | null
}
