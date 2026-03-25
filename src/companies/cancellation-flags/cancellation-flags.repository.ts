import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { CancellationFlags } from '@entities/administration/companies/cancellation-flags.entity'
import { CompanyPhotoCategories } from '@entities/administration/companies'
import { DataSource, Repository, In } from 'typeorm'
import { CancellationFlagDto } from './dto/cancellation-flag.dto'
import { checkIfRecordDoesNotExist, findRecordOrThrowError, getSortingObject } from '../../utils/functions/database.helper'
import { KEYWORD } from '../../utils/constants'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { CancellationFlagResponseDto } from './dto/get-cancellation-flag.dto'

@Injectable()
export class CancellationFlagsRepository extends Repository<CancellationFlags> {
  // eslint-disable-next-line
  constructor(
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(CompanyPhotoCategories, dataSource.createEntityManager())
  }

  /**
   * Creates cancellation flags for the given company.
   * @param cancellationFlagDto The DTO containing cancellation flag information.
   * @param companyId The ID of the company.
   * @param userId The ID of the user creating the flags.
   * @returns The newly created cancellation flag entity.
   * @throws NotFoundException if the company is not found.
   * @throws ConflictException if cancellation flags already exist for the company.
   */
  async createCancellationFlag (cancellationFlagDto: CancellationFlagDto, companyId: number, userId: number): Promise<CancellationFlags> {
    // Ensure that cancellation flags do not already exist for this company
    await checkIfRecordDoesNotExist(this.manager, CancellationFlags, { company_id: companyId }, KEYWORD.CANCELLATION_FLAG)

    // Create the new cancellation flags entity using the provided DTO
    const dbCancellationFlags = this.manager.create(CancellationFlags, { ...cancellationFlagDto, company_id: companyId })

    // Save the new record, including the user who created it
    return await this.manager.save(CancellationFlags, { ...dbCancellationFlags, created_by: userId })
  }

  /**
   * Updates cancellation flags for the given company.
   * @param cancellationFlagDto The DTO containing cancellation flag update data.
   * @param companyId The ID of the company.
   * @param userId The ID of the user performing the update.
   * @returns The updated cancellation flag entity.
   * @throws NotFoundException if the company or the cancellation flags record is not found.
   */
  async updateCancellationFlag (cancellationFlagDto: CancellationFlagDto, companyId: number, userId: number): Promise<CancellationFlags> {
    // Retrieve the existing cancellation flags record for the company
    const dbCancellationFlags = await findRecordOrThrowError<CancellationFlags>(this.manager, CancellationFlags, 'company_id', companyId)

    // Update each property from the DTO
    Object.keys(cancellationFlagDto).forEach((property) => {
      dbCancellationFlags[property] = cancellationFlagDto[property]
    })

    // Save and return the updated cancellation flags record, including the updater's ID
    return await this.manager.save(CancellationFlags, { ...dbCancellationFlags, updated_by: userId })
  }

  /**
   * Retrieves all cancellation flags for companies from the database with pagination and filtering.
   * @param paginationInfo The DTO containing pagination information (limit, page, sorting, etc.).
   * @param cancellationFlagFilterDto The DTO containing filter criteria for cancellation flags.
   * @returns A paginated response containing the cancellation flags and the total count.
   */
  async getAllCancellationFlagsWithFilterAndPagination (paginationInfo: PaginationDto): Promise<PaginationResponseDto> {
    const order = { ...getSortingObject(paginationInfo.sort_column ?? 'company_id', paginationInfo.sort_type ?? 'ASC') }
    const take = paginationInfo.limit
    const skip = (paginationInfo.page - 1) * paginationInfo.limit
    const relations = ['company']
    const select = {
      id: true,
      company_id: true,
      allows_cxl_without_printing_tickets: true,
      allows_partial_cxl_without_printing_tickets: true,
      cancellation_in_one_step: true,
      can_cancel_converted_tickets: true,
      allows_partial_cxl_whole_cabin: true,
      allows_partial_cxl_offer_tickets: true,
      only_direct_pdf_vouchers: true,
      company: {
        id: true,
        name: true,
        code: true
      }
    }

    const [data, total] = (await this.manager.findAndCount(CancellationFlags, {
      order,
      take,
      skip,
      relations,
      select
    })) as [CancellationFlags[], number]

    // Flatten the company details into the response for easier consumption.
    const transformedData = data.map((flag) => ({
      company_id: flag.company_id,
      company_code: flag.company?.code,
      company_name: flag.company?.name,
      allows_cxl_without_printing_tickets: flag.allows_cxl_without_printing_tickets,
      allows_partial_cxl_without_printing_tickets: flag.allows_partial_cxl_without_printing_tickets,
      cancellation_in_one_step: flag.cancellation_in_one_step,
      can_cancel_converted_tickets: flag.can_cancel_converted_tickets,
      allows_partial_cxl_whole_cabin: flag.allows_partial_cxl_whole_cabin,
      allows_partial_cxl_offer_tickets: flag.allows_partial_cxl_offer_tickets,
      only_direct_pdf_vouchers: flag.only_direct_pdf_vouchers
    }))

    return { data: transformedData, total }
  }

  /**
   * Retrieves cancellation flag details for the specified company codes.
   *
   * @param codes - Array of company codes to fetch cancellation flags for.
   * @returns An array of CancellationFlagResponseDto objects.
   * @throws NotFoundException if no records are found.
   */
  async getCancellationFlagsByCompanyCodes (codes: string[]): Promise<CancellationFlagResponseDto[]> {
    // Define any necessary relations.
    const relations = ['company']
    const cancellationFlags = await this.manager.find(CancellationFlags, {
      where: { company: { code: In(codes) } },
      relations
    })

    if (!cancellationFlags || cancellationFlags.length === 0) {
      throw new NotFoundException(`No cancellation flags found for company codes: ${codes.join(', ')}`)
    }

    return cancellationFlags.map((cancellationFlag) => ({
      company_id: cancellationFlag.company_id,
      company_code: cancellationFlag.company?.code,
      company_name: cancellationFlag.company?.name,
      allows_cxl_without_printing_tickets: cancellationFlag.allows_cxl_without_printing_tickets,
      allows_partial_cxl_without_printing_tickets: cancellationFlag.allows_partial_cxl_without_printing_tickets,
      cancellation_in_one_step: cancellationFlag.cancellation_in_one_step,
      can_cancel_converted_tickets: cancellationFlag.can_cancel_converted_tickets,
      allows_partial_cxl_whole_cabin: cancellationFlag.allows_partial_cxl_whole_cabin,
      allows_partial_cxl_offer_tickets: cancellationFlag.allows_partial_cxl_offer_tickets,
      only_direct_pdf_vouchers: cancellationFlag.only_direct_pdf_vouchers
    }))
  }

  /**
   * Retrieves cancellation flag details for a specific company.
   * @param companyId The ID of the company to fetch.
   * @returns An object containing company_id, company_code, company_name and the cancellation flag fields.
   * @throws NotFoundException if no record is found.
   */
  async getCancellationFlagByCompanyId (companyId: number): Promise<CancellationFlagResponseDto> {
    const relations = ['company']
    const cancellationFlag = await findRecordOrThrowError(this.manager, CancellationFlags, 'company_id', companyId, undefined, undefined, relations)

    return {
      company_id: cancellationFlag.company_id,
      company_code: cancellationFlag?.company?.code,
      company_name: cancellationFlag?.company?.name,
      allows_cxl_without_printing_tickets: cancellationFlag.allows_cxl_without_printing_tickets,
      allows_partial_cxl_without_printing_tickets: cancellationFlag.allows_partial_cxl_without_printing_tickets,
      cancellation_in_one_step: cancellationFlag.cancellation_in_one_step,
      can_cancel_converted_tickets: cancellationFlag.can_cancel_converted_tickets,
      allows_partial_cxl_whole_cabin: cancellationFlag.allows_partial_cxl_whole_cabin,
      allows_partial_cxl_offer_tickets: cancellationFlag.allows_partial_cxl_offer_tickets,
      only_direct_pdf_vouchers: cancellationFlag.only_direct_pdf_vouchers
    }
  }
}
