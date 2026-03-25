import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { FeContentGenericTranslations } from '../fe-content-generic-translations/fe-content-generic-translations.entity'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { ModulePercentages } from './module-percentage.entity'
import { ModuleGenericTranslations } from '../module-generic-translations/module-generic-translations.entity'

@Entity({
  name: 'modules',
  schema: 'common',
  comment: 'Store all modules and sub-modules'
})
export class Modules extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({
    type: 'integer',
    nullable: true,
    comment: 'Foreign Key from module, when it is sub-module we will store module_id as parent_id'
  })
    parent_id?: number | null

  @Column({
    type: 'varchar',
    unique: true,
    length: 255,
    comment: 'Module name or Sub-module name'
  })
    name: string

  @Column({ type: 'smallint', default: 0, comment: '0 = Inactive, 1 = Active' })
    status: number

  // MODULE
  // @ManyToOne(() => Modules, (module) => module.sub_modules, {
  //   onDelete: 'CASCADE'
  // })
  // @JoinColumn([{ name: 'parent_id', referencedColumnName: 'id' }])
  //   module?: Modules

  // SUB MODULES
  // @OneToMany(() => Modules, (subModule) => subModule.module)
  //   sub_modules?: Modules[]

  // MODULE PERCENTAGE
  @OneToMany(() => ModulePercentages, (modulePercentage) => modulePercentage.module)
    module_percentages?: ModulePercentages[]

  // FRONTEND CONTENT GENERIC TRANSLATION
  @OneToMany(() => FeContentGenericTranslations, (feContentGenericTranslations) => feContentGenericTranslations.module)
    frontend_content_generic_translation?: FeContentGenericTranslations[]

  @OneToMany(() => ModuleGenericTranslations, (moduleGenericTranslation) => moduleGenericTranslation.module)
    module_generic_translation?: ModuleGenericTranslations[]
}
