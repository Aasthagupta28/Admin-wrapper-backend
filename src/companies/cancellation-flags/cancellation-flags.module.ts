import { Module } from '@nestjs/common'
import { LoggerModule } from '../../logger/logger.module'
import { CancellationFlagsController } from './cancellation-flags.controller'
import { CancellationFlagsService } from './cancellation-flags.service'
import { CancellationFlagsRepository } from './cancellation-flags.repository'

@Module({
  imports: [LoggerModule],
  controllers: [CancellationFlagsController],
  providers: [CancellationFlagsService, CancellationFlagsRepository]
})
export class CancellationFlagsModule {}
