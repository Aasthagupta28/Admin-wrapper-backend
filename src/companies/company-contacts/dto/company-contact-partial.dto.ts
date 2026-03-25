import { PartialType } from '@nestjs/mapped-types'
import { CompanyContactDto } from './company-contact.dto'

export class CompanyContactPartialDto extends PartialType(CompanyContactDto) {}
