import { PartialType } from '@nestjs/mapped-types'
import { CompanyStampDto } from './company-stamp.dto'

export class CompanyStampPartialDto extends PartialType(CompanyStampDto) {}
