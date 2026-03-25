import { Column, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { AdminUsers } from '../admin-users/admin-users.entity'

@Entity({ schema: 'authentication', name: 'password_salts', comment: 'Store all password salts in this table for security reasons.' })
export class PasswordSalts {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ comment: 'Foreign Key from admin_user' })
    admin_user_id: number

  @Column({ type: 'text', comment: 'Password salt' })
    salt: string

  @UpdateDateColumn({ type: 'timestamp' })
    updated_datetime?: Date

  @OneToOne(() => AdminUsers, (adminUser) => adminUser.password_salt, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'admin_user_id', referencedColumnName: 'id' })
    admin_user?: AdminUsers | null
}
