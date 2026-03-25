import * as bcrypt from 'bcryptjs'
import { BeforeInsert, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { PasswordSalts, ResetPasswords } from '../authentication'
import { PermissionSets } from '../authentication/permission-sets.entity'
import { userRoles } from '../../../../shared/enums/user.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'

@Entity({ schema: 'authentication', name: 'admin_users', comment: 'Store all the admin user details' })
export class AdminUsers {
  @PrimaryGeneratedColumn()
    id: number

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, comment: 'Email of the admin user. [Encrypted value stored]' })
    email: string

  @Column({ type: 'text', comment: 'Password of the admin user [Encrypted value stored]' })
    password: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'First name of the admin user [Encrypted value stored]' })
    first_name?: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Last name of the admin user [Encrypted value stored]' })
    last_name?: string

  @Column({ type: 'boolean', default: false, comment: 'Indicates whether user enabled 2FA.' })
    is_2fa_enabled?: boolean | false

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Secret key for 2FA.' })
    secret_2fa?: string | null

  @Column({ type: 'int', nullable: true, comment: 'Email verification code specifically for setting up 2FA.' })
    email_2fa_setup_code?: number | null

  @Column({ type: 'timestamp', nullable: true, comment: 'Date and time of the last login.' })
    last_login_date_time?: Date

  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign key from the authentication.permission_sets table' })
    permission_set_id?: number | null

  @ManyToOne(() => PermissionSets, (permissionSet) => permissionSet.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'permission_set_id', referencedColumnName: 'id' })
    permission_set?: PermissionSets | null

  @Column({ type: 'varchar', nullable: true, length: 255, comment: getAllEnumValues(userRoles) })
    role: userRoles

  @Column({ type: 'smallint', default: 1, comment: 'Current status of the record. 0 = Inactive, 1 = Active' })
    status: number

  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date

  @UpdateDateColumn({ type: 'timestamp' })
    updated_datetime?: Date

  @OneToOne(() => PasswordSalts, (passwordSalt) => passwordSalt.admin_user)
    password_salt?: PasswordSalts

  @OneToOne(() => ResetPasswords, (resetPassword) => resetPassword.admin_user)
    reset_password?: ResetPasswords[]

  @BeforeInsert()
  async hashPassword () {
    if (this.password) {
      if (!this.password_salt?.salt) {
        throw new Error('Salt is required to hash the password')
      }
      this.password = await bcrypt.hash(this.password, this.password_salt.salt)
    }
  }

  async validatePassword (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password)
  }
}
