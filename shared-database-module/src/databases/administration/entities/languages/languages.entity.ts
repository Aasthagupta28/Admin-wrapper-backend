import { ApiPropertyOptional } from '@nestjs/swagger'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
// import { VesselBigTexts } from '../../vessels/entities/vessel-big-texts.entity'
import { languageStatus } from '../../../../shared/enums/languages.enums'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { ModuleGenericTranslations } from '../module-generic-translations/module-generic-translations.entity'

@Entity({
  name: 'languages',
  schema: 'common',
  comment: 'Store all the languages of the world'
})
export class Languages extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Column({ type: 'varchar', comment: 'Name of the language' })
    name: string

  @Column({
    type: 'varchar',
    length: 10,
    nullable: true,
    comment: 'Code of the language'
  })
    code?: string | null

  @ApiPropertyOptional({
    type: Number,
    description: getAllEnumValues(languageStatus)
  })
  @Column({ type: 'smallint', default: 1, comment: '0 = Inactive, 1 = Active' })
    status: number

  // VESSEL BIG TEXT
  // @OneToMany(() => VesselBigTexts, (vesselBigText) => vesselBigText.language)
  //   vessel_big_text?: VesselBigTexts

  //   @OneToMany(() => ContentGenericTranslations, (contentGenericTranslation) => contentGenericTranslation.language)
  //     contentGenericTranslation: ContentGenericTranslations[]

  // @OneToMany(() => FeContentGenericTranslations, (feContentGenericTranslation) => feContentGenericTranslation.language)
  //   feContentGenericTranslation: FeContentGenericTranslations[]

  @OneToMany(() => ModuleGenericTranslations, (moduleGenericTranslation) => moduleGenericTranslation.language)
    module_generic_translation?: ModuleGenericTranslations[]
}
