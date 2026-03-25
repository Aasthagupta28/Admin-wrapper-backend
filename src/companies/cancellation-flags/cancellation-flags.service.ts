import { Injectable } from '@nestjs/common'
import { CancellationFlagsRepository } from './cancellation-flags.repository'
import { CancellationFlagDto } from './dto/cancellation-flag.dto'
import { CancellationFlags } from '@entities/administration/companies/cancellation-flags.entity'
import { PaginationDto, PaginationResponseDto } from '../../utils/dtos/pagination.dto'
import { CancellationFlagResponseDto } from './dto/get-cancellation-flag.dto'

@Injectable()
export class CancellationFlagsService {
  // eslint-disable-next-line
  constructor(private readonly cancellationFlagsRepository: CancellationFlagsRepository) {}

  /**
   * Creates a new cancellation flag in the database.
   * @param cancellationFlagDto The DTO containing cancellation flag information to create.
   * @returns The newly created cancellation flag entity.
   */
  async createCancellationFlag (cancellationFlagDto: CancellationFlagDto, companyId: number, userId: number): Promise<CancellationFlags> {
    return await this.cancellationFlagsRepository.createCancellationFlag(cancellationFlagDto, companyId, userId)
  }

  /**
   * Updates cancellation flags for a specific company.
   * @param cancellationFlagDto The DTO containing cancellation flag update data.
   * @param companyId The ID of the company.
   * @param userId The ID of the user performing the update.
   * @returns The updated cancellation flag entity.
   */
  async updateCancellationFlag (cancellationFlagDto: CancellationFlagDto, companyId: number, userId: number): Promise<CancellationFlags> {
    return await this.cancellationFlagsRepository.updateCancellationFlag(cancellationFlagDto, companyId, userId)
  }

  /**
   * Retrieves all cancellation flags for companies from the database with pagination and filtering.
   * The filtering criteria (e.g. by company ID) are provided through the cancellationFlagFilterDto.
   * @param paginationInfo The DTO containing pagination information (limit, page, sorting, etc.).
   * @param cancellationFlagFilterDto The DTO containing filter criteria for cancellation flags.
   * @returns A paginated response containing the cancellation flags and the total count.
   */
  async getAllCancellationFlagsWithFilterAndPagination (paginationInfo: PaginationDto): Promise<PaginationResponseDto> {
    return await this.cancellationFlagsRepository.getAllCancellationFlagsWithFilterAndPagination(paginationInfo)
  }

  /**
   * Get cancellation flag details by companyId from the database
   * @param getAccommodationsData The DTO containing accommodation details to get.
   */
  async getCancellationFlagsByCompanyCodes (codes: string[]): Promise<CancellationFlagResponseDto[]> {
    return await this.cancellationFlagsRepository.getCancellationFlagsByCompanyCodes(codes)
  }

  /**
   * Get cancellation flag details by companyId from the database
   * @param getAccommodationsData The DTO containing accommodation details to get.
   */
  async getCancellationFlagByCompanyId (companyId: number): Promise<CancellationFlagResponseDto> {
    return await this.cancellationFlagsRepository.getCancellationFlagByCompanyId(companyId)
  }
}
