import { DataSource, FindOptionsWhere, Repository } from 'typeorm'
import { Injectable, NotFoundException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import * as bcrypt from 'bcryptjs'
import * as entity from '@entities/administration/admin-users/admin-users.entity'
import { adminUserStatus } from './enums/admin-users.enums'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import * as authenticationEntity from '@entities/administration/authentication'
import { InjectDataSource } from '@nestjs/typeorm'

@Injectable()
export class AdminUsersRepository extends Repository<entity.AdminUsers> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource,
    private readonly configService: ConfigService
  ) {
    super(entity.AdminUsers, dataSource.createEntityManager())
  }

  /**
   * Asynchronously finds an active admin user based on optional parameters.
   * @param email Optional email address of the admin user to search for.
   * @param adminUserId Optional ID of the admin user to search for.
   * @returns A promise that resolves to the found AdminUser or null if not found.
   */
  async findAdminUser (email?: string, adminUserId?: number): Promise<entity.AdminUsers | null> {
    // Initialize the where clause with the condition for active admin users.
    const where: FindOptionsWhere<entity.AdminUsers> = { status: adminUserStatus.Active }

    // Add the email condition if provided.
    if (email) {
      where.email = email
    }

    // Add the adminUserId condition if provided.
    if (adminUserId) {
      where.id = adminUserId
    }

    // Perform the database query to find the admin user with optional password salt relation.
    return await this.findOne({ where, relations: ['password_salt'] })
  }

  /**
   * Asynchronously sets the two-factor authentication secret for a specified admin user.
   * @param secret The secret to set for two-factor authentication.
   * @param adminUserId The ID of the admin user whose secret is being set.
   * @returns A promise that resolves once the secret is successfully set.
   */
  async setTwoFactorAuthenticationSecret (secret: string, adminUserId: number): Promise<void> {
    // Find the active admin user record based on adminUserId or throw an error.
    const dbAdminUser = await findRecordOrThrowError(this.manager, entity.AdminUsers, 'id', adminUserId, { status: adminUserStatus.Active })

    // Update the two-factor authentication secret.
    dbAdminUser.secret_2fa = secret

    // Save the updated admin user record.
    await this.save(dbAdminUser)
  }

  /**
   * Asynchronously sets the two-factor authentication flag for a specified admin user.
   * @param isEnable Whether two-factor authentication should be enabled or disabled.
   * @param adminUserId The ID of the admin user whose two-factor authentication flag is being set.
   * @returns A promise that resolves once the flag is successfully set.
   */
  async setTwoFactorAuthenticationFlag (isEnable: boolean, adminUserId: number): Promise<void> {
    // Find the active admin user record based on adminUserId or throw an error.
    const dbAdminUser = await findRecordOrThrowError(this.manager, entity.AdminUsers, 'id', adminUserId, { status: adminUserStatus.Active })

    // Update the two-factor authentication flag.
    dbAdminUser.is_2fa_enabled = isEnable
    // Remove code to setup 2FA
    dbAdminUser.email_2fa_setup_code = null

    // Save the updated admin user record.
    await this.save(dbAdminUser)
  }

  /**
   * Asynchronously updates the password for a specified admin user.
   * @param newPassword The new password to be set for the admin user.
   * @param adminUserId The ID of the admin user whose password is being updated.
   * @returns A promise that resolves once the password is successfully updated.
   */
  async updatePassword (newPassword: string, adminUserId: number): Promise<void> {
    // Find the active admin user record based on adminUserId or throw an error.
    const dbAdminUser = await this.findOne({ where: { id: adminUserId, status: adminUserStatus.Active }, relations: ['password_salt'] })
    if (!dbAdminUser || !dbAdminUser.password_salt) {
      throw new NotFoundException('No user found.')
    }
    // Generate salt
    const salt = await bcrypt.genSalt(this.configService.get('bcrypt.saltRounds'))
    // Update the password.
    dbAdminUser.password = await bcrypt.hash(newPassword, salt)
    dbAdminUser.password_salt.salt = salt

    // Save the updated admin user record.
    await this.save(dbAdminUser)
    await this.manager.save(authenticationEntity.PasswordSalts, dbAdminUser.password_salt)
  }
}
