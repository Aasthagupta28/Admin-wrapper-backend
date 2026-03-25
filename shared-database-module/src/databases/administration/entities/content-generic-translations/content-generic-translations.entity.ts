import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'

@Entity({
  name: 'content_generic_translations',
  schema: 'common',
  comment: 'Store all the content generic translations'
})
export class ContentGenericTranslations extends BaseEntity {
  @PrimaryGeneratedColumn()
    id: number

  @Column()
    text: string

  @Index()
  @Column({ nullable: true, default: null })
    parentId?: number

  // @ManyToOne(() => ContentGenericTranslation, (translation) => translation.children)
  //   parent: ContentGenericTranslation
  @Index()
  @Column({ nullable: true, default: null })
    languageId: number

  // @ManyToOne(() => Languages, (language) => language.contentGenericTranslation)
  //   language: Languages

  // @OneToMany(() => ContentGenericTranslation, (contentGenericTranslation) => contentGenericTranslation.parent)
  //   children: ContentGenericTranslation[]
}
