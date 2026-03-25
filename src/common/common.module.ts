import { Module } from '@nestjs/common'
import { CommonService } from './common.service'
import { CommonController } from './common.controller'
import { LoggerModule } from '../logger/logger.module'

@Module({
  imports: [LoggerModule],
  controllers: [CommonController],
  providers: [CommonService]
})
export class CommonModule {}
