import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { DataSource } from 'typeorm'
import { Companies } from '@entities/administration/companies/companies.entity'
import { CompanyMedia } from '@entities/administration/company-media/company-media.entity'
import { FeContentGenericTranslations } from '@entities/administration/fe-content-generic-translations/fe-content-generic-translations.entity'
import { Languages } from '@entities/administration/languages/languages.entity'
import { Modules } from '@entities/administration/common/module.entity'
import { Websites } from '@entities/administration/websites/websites.entity'
import { promises as fs } from 'node:fs'
import * as path from 'node:path'
import { randomUUID } from 'node:crypto'

const SUPPORTED_LOCALES = ['en', 'el', 'it'] as const
const COMPANY_TEXTS_MODULE = 'company-texts'
const COMPANY_MEDIA_TYPES = ['main', 'logo', 'gallery'] as const

type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]
type CompanyMediaType = (typeof COMPANY_MEDIA_TYPES)[number]
type UploadedMediaFile = {
  fieldname: string
  originalname: string
  buffer: Buffer
}
type MediaFileValue = UploadedMediaFile | string | null | undefined

type CompanyContentContext = {
  company: Companies
  locale: SupportedLocale
  language: Languages
  module: Modules
  website: Websites
  site: string
}

type CompanyMediaContext = {
  company: Companies
  locale: SupportedLocale
  site: string
}

type CompanyMediaInput = {
  companyId: number
  site: string
  locale: string
  mainPhoto?: MediaFileValue
  mainAlt?: string
  logoPhoto?: MediaFileValue
  logoAlt?: string
  galleryPhotos?: Array<{
    photo?: MediaFileValue
    alt?: string
  }>
}

@Injectable()
export class ContentManagementService {
  constructor (
    @InjectDataSource('administration_database')
    private readonly dataSource: DataSource
  ) {}

  private normalizeCompanyId (companyIdRaw: unknown) {
    const companyId = Number(companyIdRaw)
    if (!Number.isFinite(companyId) || companyId <= 0) {
      throw new BadRequestException('A valid companyId is required.')
    }

    return companyId
  }

  private normalizeSite (siteRaw: unknown) {
    const site = String(siteRaw || '')
      .trim()
      .toLowerCase()
    if (!site) {
      throw new BadRequestException('A valid site is required.')
    }

    return site
  }

  private normalizeLocale (localeRaw: unknown): SupportedLocale {
    const locale = String(localeRaw || '')
      .trim()
      .toLowerCase()
    if (!SUPPORTED_LOCALES.includes(locale as SupportedLocale)) {
      throw new BadRequestException('A valid locale is required.')
    }

    return locale as SupportedLocale
  }

  private normalizeAlt (value: unknown) {
    return value == null ? '' : String(value).trim()
  }

  private buildContextId (companyId: number, site: string, locale: string) {
    return `${companyId}:${site}:${locale}`
  }

  private setNestedValue (target: Record<string, any>, pathValue: string, value: any) {
    const keys = pathValue.split('.')
    let cursor = target

    keys.forEach((key, index) => {
      const isLast = index === keys.length - 1
      if (isLast) {
        cursor[key] = value
        return
      }

      if (!cursor[key] || typeof cursor[key] !== 'object' || Array.isArray(cursor[key])) {
        cursor[key] = {}
      }

      cursor = cursor[key]
    })
  }

  private flattenContentValues (value: Record<string, any>, parentPath = ''): Array<{ fieldName: string; value: string }> {
    return Object.entries(value).flatMap(([key, entry]) => {
      if (entry === undefined) return []

      const nextPath = parentPath ? `${parentPath}.${key}` : key
      if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
        return this.flattenContentValues(entry, nextPath)
      }

      return [{ fieldName: nextPath, value: entry == null ? '' : String(entry) }]
    })
  }

  private getMultipartPathSegments (key: string) {
    return key
      .replace(/\]/g, '')
      .split(/\[|\./)
      .map((segment) => segment.trim())
      .filter(Boolean)
  }

  private setMultipartValue (target: Record<string, any>, key: string, value: string | UploadedMediaFile) {
    const segments = this.getMultipartPathSegments(key)
    let cursor: any = target

    segments.forEach((segment, index) => {
      const isLast = index === segments.length - 1
      const nextSegment = segments[index + 1]
      const nextIsIndex = nextSegment != null && String(Number(nextSegment)) === nextSegment
      const currentIsIndex = String(Number(segment)) === segment

      if (isLast) {
        if (currentIsIndex && Array.isArray(cursor)) {
          cursor[Number(segment)] = value
        } else {
          cursor[segment] = value
        }
        return
      }

      if (currentIsIndex) {
        const numericIndex = Number(segment)
        if (!Array.isArray(cursor)) {
          throw new BadRequestException(`Invalid multipart structure for key "${key}".`)
        }

        if (cursor[numericIndex] == null) {
          cursor[numericIndex] = nextIsIndex ? [] : {}
        }

        cursor = cursor[numericIndex]
        return
      }

      if (cursor[segment] == null) {
        cursor[segment] = nextIsIndex ? [] : {}
      }

      cursor = cursor[segment]
    })
  }

  private filePathToAbsolute (filePath: string) {
    return path.resolve(process.cwd(), 'public', ...String(filePath).split('/'))
  }

  private buildMediaUrl (filePath: string, origin: string) {
    const normalizedOrigin = origin.replace(/\/$/, '')
    return `${normalizedOrigin}/uploads/${String(filePath).replace(/\\/g, '/').replace(/^\/+/, '')}`
  }

  private serializeMediaRecord (record: CompanyMedia, locale: SupportedLocale, origin: string) {
    return {
      id: record.id,
      url: this.buildMediaUrl(record.filePath, origin),
      filename: path.basename(record.filePath),
      alt: record.alt?.[locale] || ''
    }
  }

  private async deleteFileIfExists (filePath: string | null | undefined) {
    if (!filePath) return

    try {
      await fs.unlink(this.filePathToAbsolute(filePath))
    } catch (error: any) {
      if (error?.code !== 'ENOENT') {
        throw error
      }
    }
  }

  private async writeIncomingFile (file: UploadedMediaFile, companyId: number, site: string, type: CompanyMediaType) {
    const originalName = typeof file.originalname === 'string' ? file.originalname : 'upload.bin'
    const ext = path.extname(originalName) || ''
    const relativePath = path.posix.join('company-media', String(companyId), site, type, `${randomUUID()}${ext}`)
    const absolutePath = this.filePathToAbsolute(relativePath)

    await fs.mkdir(path.dirname(absolutePath), { recursive: true })
    await fs.writeFile(absolutePath, file.buffer)

    return relativePath
  }

  private mergeAlt (existingAlt: Record<string, string> | undefined, locale: SupportedLocale, nextAlt: string) {
    return {
      ...(existingAlt || {}),
      [locale]: nextAlt
    }
  }

  private async resolveCompanyContentContext (companyIdRaw: unknown, siteRaw: unknown, localeRaw: unknown): Promise<CompanyContentContext> {
    const companyId = this.normalizeCompanyId(companyIdRaw)
    const site = this.normalizeSite(siteRaw)
    const locale = this.normalizeLocale(localeRaw)

    const companyRepository = this.dataSource.getRepository(Companies)
    const moduleRepository = this.dataSource.getRepository(Modules)
    const websiteRepository = this.dataSource.getRepository(Websites)
    const languageRepository = this.dataSource.getRepository(Languages)

    const [company, module, website, language] = await Promise.all([
      companyRepository.findOne({ where: { id: companyId } }),
      moduleRepository.createQueryBuilder('module').where('LOWER(module.name) = :name', { name: COMPANY_TEXTS_MODULE }).getOne(),
      websiteRepository.createQueryBuilder('website').where('LOWER(website.name) = :site', { site }).getOne(),
      languageRepository.createQueryBuilder('language').where('LOWER(language.code) = :locale', { locale }).getOne()
    ])

    if (!company) {
      throw new NotFoundException(`Company "${companyId}" was not found.`)
    }

    if (!module) {
      throw new NotFoundException(`Module "${COMPANY_TEXTS_MODULE}" was not found.`)
    }

    if (!website) {
      throw new NotFoundException(`Website "${site}" was not found.`)
    }

    if (!language) {
      throw new NotFoundException(`Language "${locale}" was not found.`)
    }

    return {
      company,
      locale,
      language,
      module,
      website,
      site
    }
  }

  private async resolveCompanyMediaContext (companyIdRaw: unknown, siteRaw: unknown, localeRaw: unknown): Promise<CompanyMediaContext> {
    const companyId = this.normalizeCompanyId(companyIdRaw)
    const site = this.normalizeSite(siteRaw)
    const locale = this.normalizeLocale(localeRaw)

    const company = await this.dataSource.getRepository(Companies).findOne({ where: { id: companyId } })
    if (!company) {
      throw new NotFoundException(`Company "${companyId}" was not found.`)
    }

    return {
      company,
      locale,
      site
    }
  }

  async getCompanyContent (companyIdRaw: unknown, siteRaw: unknown, localeRaw: unknown) {
    const context = await this.resolveCompanyContentContext(companyIdRaw, siteRaw, localeRaw)
    const translationRepository = this.dataSource.getRepository(FeContentGenericTranslations)
    const rows = await translationRepository.find({
      where: {
        reference_id: context.company.id,
        module_id: context.module.id,
        website_id: context.website.id,
        language_id: context.language.id
      },
      order: {
        id: 'ASC'
      }
    })

    const data: Record<string, any> = {}
    rows.forEach((row) => {
      if (!row.field_name) return
      this.setNestedValue(data, row.field_name, row.translated_text ?? '')
    })

    return {
      id: this.buildContextId(context.company.id, context.site, context.locale),
      data
    }
  }

  async saveCompanyContent (body: Record<string, any>) {
    const context = await this.resolveCompanyContentContext(body?.companyId, body?.site, body?.locale)
    const payload = { ...(body || {}) }
    delete payload.companyId
    delete payload.site
    delete payload.locale
    delete payload.contentSubModule

    const flattenedFields = this.flattenContentValues(payload)

    await this.dataSource.transaction(async (manager) => {
      const translationRepository = manager.getRepository(FeContentGenericTranslations)
      const existingRows = await translationRepository.find({
        where: {
          reference_id: context.company.id,
          module_id: context.module.id,
          website_id: context.website.id,
          language_id: context.language.id
        }
      })

      const existingByField = new Map(existingRows.map((row) => [row.field_name || '', row]))

      for (const field of flattenedFields) {
        const existing = existingByField.get(field.fieldName)
        const normalizedValue = field.value

        if (!normalizedValue.trim()) {
          if (existing?.id) {
            await translationRepository.delete(existing.id)
          }
          continue
        }

        if (existing) {
          existing.translated_text = normalizedValue
          await translationRepository.save(existing)
          continue
        }

        const nextRow = translationRepository.create({
          language_id: context.language.id,
          module_id: context.module.id,
          website_id: context.website.id,
          reference_id: context.company.id,
          field_name: field.fieldName,
          translated_text: normalizedValue
        })
        await translationRepository.save(nextRow)
      }
    })

    return this.getCompanyContent(context.company.id, context.site, context.locale)
  }

  async getCompanyMedia (companyIdRaw: unknown, siteRaw: unknown, localeRaw: unknown, origin: string) {
    const context = await this.resolveCompanyMediaContext(companyIdRaw, siteRaw, localeRaw)
    const mediaRepository = this.dataSource.getRepository(CompanyMedia)
    const rows = await mediaRepository.find({
      where: {
        companyId: context.company.id,
        site: context.site
      },
      relations: ['company'],
      order: {
        id: 'ASC'
      }
    })

    const main = rows.find((row) => row.type === 'main')
    const logo = rows.find((row) => row.type === 'logo')
    const gallery = rows.filter((row) => row.type === 'gallery')

    return {
      id: `${context.company.id}:${context.site}`,
      data: {
        mainPhoto: main ? this.serializeMediaRecord(main, context.locale, origin) : null,
        mainAlt: main?.alt?.[context.locale] || '',
        logoPhoto: logo ? this.serializeMediaRecord(logo, context.locale, origin) : null,
        logoAlt: logo?.alt?.[context.locale] || '',
        galleryPhotos: gallery.map((row) => ({
          photo: this.serializeMediaRecord(row, context.locale, origin),
          alt: row.alt?.[context.locale] || ''
        }))
      }
    }
  }

  parseCompanyMediaInput (body: Record<string, any>, files: UploadedMediaFile[] = []): CompanyMediaInput {
    const data: Record<string, any> = {}

    const bodyAny = body || {}

    if (bodyAny.galleryPhotos !== undefined) {
      const rawGalleryPhotos = bodyAny.galleryPhotos

      if (Array.isArray(rawGalleryPhotos)) {
        data.galleryPhotos = rawGalleryPhotos.map((item: any) => {
          if (!item || typeof item !== 'object') return { alt: item }
          return { ...item, alt: item.alt }
        })
      } else if (rawGalleryPhotos && typeof rawGalleryPhotos === 'object') {
        const arr: any[] = []
        for (const [idx, item] of Object.entries(rawGalleryPhotos)) {
          const numericIdx = Number(idx)
          if (!Number.isFinite(numericIdx)) continue
          if (!item || typeof item !== 'object') arr[numericIdx] = { alt: item }
          else arr[numericIdx] = { ...item, alt: (item as any).alt }
        }
        data.galleryPhotos = arr
      }
    }

    for (const [key, value] of Object.entries(bodyAny)) {
      if (key === 'galleryPhotos') continue
      if (value == null) continue

      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item == null) return
          this.setMultipartValue(data, key, typeof item === 'string' ? item : String(item))
        })
        continue
      }

      if (typeof value === 'object') continue

      this.setMultipartValue(data, key, String(value))
    }

    // Always place uploaded files using the original multipart fieldname.
    files.forEach((file) => {
      this.setMultipartValue(data, file.fieldname, file)
    })

    return data as CompanyMediaInput
  }

  private async resolveFilePath (value: MediaFileValue, existingRow: CompanyMedia | undefined, companyId: number, site: string, type: CompanyMediaType, createdFiles: string[]) {
    if (value && typeof value === 'object' && 'buffer' in value) {
      const nextPath = await this.writeIncomingFile(value as UploadedMediaFile, companyId, site, type)
      createdFiles.push(nextPath)
      return nextPath
    }

    if (typeof value === 'string' && value.trim()) {
      if (!existingRow || String(existingRow.id) !== value.trim()) {
        throw new BadRequestException(`Media record "${value}" is invalid for ${type}.`)
      }
      return existingRow.filePath
    }

    return existingRow?.filePath || null
  }

  async saveCompanyMedia (input: CompanyMediaInput, origin: string) {
    const context = await this.resolveCompanyMediaContext(input.companyId, input.site, input.locale)
    const createdFiles: string[] = []
    const filesToDeleteAfterCommit: string[] = []

    try {
      await this.dataSource.transaction(async (manager) => {
        const mediaRepository = manager.getRepository(CompanyMedia)
        const existingRows = await mediaRepository.find({
          where: {
            companyId: context.company.id,
            site: context.site
          },
          relations: ['company'],
          order: {
            id: 'ASC'
          }
        })

        const existingByType = new Map(existingRows.map((row) => [row.type, row]))
        const galleryById = new Map(existingRows.filter((row) => row.type === 'gallery').map((row) => [String(row.id), row]))
        const retainedGalleryIds = new Set<string>()

        for (const type of ['main', 'logo'] as const) {
          const photoKey = type === 'main' ? 'mainPhoto' : 'logoPhoto'
          const altKey = type === 'main' ? 'mainAlt' : 'logoAlt'
          const existingRow = existingByType.get(type)
          const nextAlt = this.normalizeAlt(input[altKey])
          const nextFilePath = await this.resolveFilePath(input[photoKey], existingRow, context.company.id, context.site, type, createdFiles)

          if (!nextFilePath) continue

          if (existingRow) {
            const previousFilePath = existingRow.filePath
            existingRow.filePath = nextFilePath
            existingRow.alt = this.mergeAlt(existingRow.alt, context.locale, nextAlt)
            existingRow.company = context.company
            existingRow.companyId = context.company.id
            await mediaRepository.save(existingRow)

            if (previousFilePath !== nextFilePath) {
              filesToDeleteAfterCommit.push(previousFilePath)
            }
            continue
          }

          const nextRow = mediaRepository.create({
            company: context.company,
            companyId: context.company.id,
            site: context.site,
            type,
            filePath: nextFilePath,
            alt: this.mergeAlt({}, context.locale, nextAlt)
          })
          await mediaRepository.save(nextRow)
        }

        const galleryItems = Array.isArray(input.galleryPhotos) ? input.galleryPhotos : []
        for (const item of galleryItems) {
          const rawPhoto = item?.photo
          const existingRow = typeof rawPhoto === 'string' && rawPhoto.trim() ? galleryById.get(rawPhoto.trim()) : undefined
          const nextAlt = this.normalizeAlt(item?.alt)
          const nextFilePath = await this.resolveFilePath(rawPhoto, existingRow, context.company.id, context.site, 'gallery', createdFiles)

          if (!nextFilePath) continue

          if (existingRow) {
            retainedGalleryIds.add(String(existingRow.id))
            const previousFilePath = existingRow.filePath
            existingRow.filePath = nextFilePath
            existingRow.alt = this.mergeAlt(existingRow.alt, context.locale, nextAlt)
            existingRow.company = context.company
            existingRow.companyId = context.company.id
            await mediaRepository.save(existingRow)

            if (previousFilePath !== nextFilePath) {
              filesToDeleteAfterCommit.push(previousFilePath)
            }
            continue
          }

          const nextRow = mediaRepository.create({
            company: context.company,
            companyId: context.company.id,
            site: context.site,
            type: 'gallery',
            filePath: nextFilePath,
            alt: this.mergeAlt({}, context.locale, nextAlt)
          })
          const savedRow = await mediaRepository.save(nextRow)
          retainedGalleryIds.add(String(savedRow.id))
        }

        const galleryRowsToDelete = existingRows.filter((row) => row.type === 'gallery' && !retainedGalleryIds.has(String(row.id)))
        if (galleryRowsToDelete.length) {
          await mediaRepository.remove(galleryRowsToDelete)
          filesToDeleteAfterCommit.push(...galleryRowsToDelete.map((row) => row.filePath))
        }
      })
    } catch (error) {
      await Promise.all(createdFiles.map(async (filePath) => await this.deleteFileIfExists(filePath)))
      throw error
    }

    await Promise.all(filesToDeleteAfterCommit.map(async (filePath) => await this.deleteFileIfExists(filePath)))

    return this.getCompanyMedia(context.company.id, context.site, context.locale, origin)
  }
}
