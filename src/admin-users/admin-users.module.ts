import { Module } from '@nestjs/common'
import { AdminUsersRepository } from './admin-users.repository'

@Module({
  exports: [],
  providers: [AdminUsersRepository]
})
export class AdminUsersModule {}
