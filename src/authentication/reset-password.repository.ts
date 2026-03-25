import { DataSource, Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import * as entity from '@entities/administration/authentication'
import { InjectDataSource } from '@nestjs/typeorm'

@Injectable()
export class ResetPasswordRepository extends Repository<entity.ResetPasswords> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(entity.ResetPasswords, dataSource.createEntityManager())
  }

  /**
   * Adds or updates reset password data for an admin user based on the provided email.
   * @param email The email address of the admin user.
   * @param resetPasswordData The data to be added or updated for the reset password.
   * @returns A promise that resolves to the created or updated ResetPassword entity.
   */
  async addOrUpdateResetPassword (adminUserId: number, resetPasswordData: Partial<entity.ResetPasswords>): Promise<entity.ResetPasswords> {
    // Find existing reset password record for the admin user
    let resetPassword = await this.findOne({ where: { admin_user_id: adminUserId } })

    // If no existing record is found, create a new one
    if (!resetPassword) {
      resetPassword = new entity.ResetPasswords()
      resetPassword.admin_user_id = adminUserId
    }

    // Update the reset password data with the provided data
    Object.assign(resetPassword, resetPasswordData)

    // Save the reset password record to the database
    return await this.save(resetPassword)
  }

  /**
   * Updates the is_expired flag to true for the given reset password record.
   * @param resetPassword The ResetPassword entity to be updated.
   * @returns A promise that resolves to the updated ResetPassword entity.
   */
  async expireResetPassword (resetPassword: entity.ResetPasswords): Promise<entity.ResetPasswords> {
    // Update the is_expired flag to true
    resetPassword.is_expired = true

    // Save the reset password record to the database
    return await this.save(resetPassword)
  }
}
