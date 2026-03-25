import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { softDeleteStatus } from '../../../../shared/enums/common.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { EmailTemplates } from '../templates/email-template.entity'
import { SMSTemplates } from '../templates/sms-template.entity'

@Entity({
  name: 'websites',
  schema: 'common',
  comment: 'Store all the websites of the world'
})
export class Websites extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @Column({ type: 'varchar', unique: true, comment: 'Name of the website' })
    name: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Title of the website' })
    title?: string | null

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'URL of the website (homepage)' })
    url?: string | null

  @Column({ type: 'text', nullable: true, comment: 'Postal address of the website/company' })
    address?: string | null

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Telephone number' })
    tel?: string | null

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Fax number' })
    fax?: string | null

  @Column({ type: 'text', nullable: true, comment: 'Email signature of the website' })
    signature?: string | null

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(softDeleteStatus)
  })
  @Column({
    type: 'smallint',
    default: softDeleteStatus.Active,
    comment: '0 = Inactive, 1 = Active'
  })
    status: number

  // Email Templates
  @OneToMany(() => EmailTemplates, (template) => template.website)
    email_templates?: EmailTemplates[]

  // Sms Templates
  @OneToMany(() => SMSTemplates, (template) => template.website)
    sms_templates?: SMSTemplates[]

  // VESSEL BIG TEXT
  // @OneToMany(() => VesselBigTexts, (vesselBigText) => vesselBigText.website)
  //   vessel_big_text?: VesselBigTexts

  // FRONTEND CONTENT GENERIC TRANSLATION
  // @OneToMany(() => FrontendContentGenericTranslations, (frontendContentGenericTranslation) => frontendContentGenericTranslation.website)
  //   frontend_content_generic_translation?: FrontendContentGenericTranslations
}
