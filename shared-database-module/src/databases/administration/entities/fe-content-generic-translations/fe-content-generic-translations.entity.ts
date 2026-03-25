import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Modules } from '../common/module.entity'
import { Languages } from '../languages/languages.entity'
import { Websites } from '../websites/websites.entity'

@Entity({
  name: 'frontend_content_generic_translations',
  schema: 'common',
  comment: 'Store Frontend Specific Content Translations like front-end pages, photo alt text, agencies custom front-end text'
})
export class FeContentGenericTranslations extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({ example: 1 })
  @Index()
  @Column({
    type: 'bigint',
    nullable: true,
    comment: 'Foreign Key from languages'
  })
    language_id?: number | null

  @ApiProperty({ example: 1 })
  @Index()
  @Column({
    type: 'bigint',
    nullable: true,
    comment: 'Foreign Key from module'
  })
    module_id?: number | null

  @ApiProperty({ example: 1 })
  @Index()
  @Column({
    type: 'bigint',
    nullable: true,
    comment: 'Foreign Key from module'
  })
    website_id?: number | null

  @ApiProperty({ example: 1 })
  @Index()
  @Column({
    type: 'bigint',
    nullable: true,
    comment: 'Foreign Key from multiple tables'
  })
    reference_id?: number | null | string

  @ApiProperty({ example: 'big_text' })
  @Column({
    type: 'varchar',
    nullable: true,
    comment: 'Here we will store db column_name for which we are doing translation'
  })
    field_name?: string | null

  @ApiProperty({ example: 'Text goes here' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'Actual value of translation'
  })
    translated_text?: string | null

  // MODULE
  @ManyToOne(() => Modules, (module) => module.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'module_id', referencedColumnName: 'id' }])
    module?: Modules

  // WEBSITE
  @ManyToOne(() => Websites, (website) => website.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'website_id', referencedColumnName: 'id' }])
    website?: Websites

  // LANGUAGE
  @ManyToOne(() => Languages, (language) => language.id, {
    onDelete: 'CASCADE'
  })
  @JoinColumn([{ name: 'language_id', referencedColumnName: 'id' }])
    language?: Languages
}
