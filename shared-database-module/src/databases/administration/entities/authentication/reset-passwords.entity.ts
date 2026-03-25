import { Column, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { AdminUsers } from '../admin-users/admin-users.entity'

@Entity({ schema: 'authentication', name: 'reset_passwords', comment: 'Store information to reset the password of User' })
export class ResetPasswords {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from admin_user' })
    admin_user_id: number

  @Column({ type: 'uuid', comment: 'UUID to track request of reset password' })
    uuid: string

  @Column({ type: 'boolean', default: false, comment: 'When user resets the password, we will update this flag to true.' })
    is_expired: boolean

  @UpdateDateColumn({ type: 'timestamp with time zone', comment: 'After 24 hours of request, user will not be allowed to reset the password.' })
    updated_at: Date

  @OneToOne(() => AdminUsers, (adminUser: AdminUsers) => adminUser.reset_password, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'admin_user_id', referencedColumnName: 'id' })
    admin_user?: AdminUsers | null
}
