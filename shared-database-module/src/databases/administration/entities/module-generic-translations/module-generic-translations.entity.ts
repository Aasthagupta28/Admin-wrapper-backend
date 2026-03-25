import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { Languages } from '../languages/languages.entity'
import { Modules } from '../common/module.entity'

@Entity({
  name: 'module_generic_translations',
  schema: 'translation',
  comment: 'Store all the module generic translations'
})
export class ModuleGenericTranslations extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'int', comment: 'Foreign Key from languages table' })
    language_id: number

  @Index()
  @Column({ type: 'int', comment: 'Foreign Key from modules table' })
    module_id: number

  @Index()
  @Column({ type: 'int', nullable: true, comment: 'ID of the specific entity within the module' })
    reference_id?: number | null

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'The database column name for translation'
  })
    field_name?: string | null

  @Column({
    type: 'text',
    nullable: true,
    comment: 'The translated text'
  })
    translated_text?: string | null

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'Service type (e.g., Ferry, Car Rental, Hotels, Tours, etc.)'
  })
    service_type?: string | null

  @ManyToOne(() => Languages, (language) => language.module_generic_translation)
  @JoinColumn({ name: 'language_id', referencedColumnName: 'id' })
    language: Languages

  @ManyToOne(() => Modules, (module) => module.module_generic_translation)
  @JoinColumn({ name: 'module_id', referencedColumnName: 'id' })
    module: Modules
}
