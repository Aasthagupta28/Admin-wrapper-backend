import { AnyFilesInterceptor } from '@nestjs/platform-express'
import { Body, Controller, Get, HttpException, HttpStatus, Post, Query, Req, Res, UploadedFiles, UseInterceptors } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import type { Request, Response } from 'express'
import { ContentManagementService } from './content-management.service'

type UploadedMediaFile = {
  fieldname: string
  originalname: string
  buffer: Buffer
}

@ApiTags('Content Management')
@Controller()
export class ContentManagementController {
  constructor (private readonly contentManagementService: ContentManagementService) {}

  private sendError (res: Response, error: unknown) {
    if (error instanceof HttpException) {
      const response = error.getResponse()
      const message =
        typeof response === 'string' ? response : Array.isArray((response as any)?.message) ? (response as any).message.join(', ') : (response as any)?.message || error.message

      return res.status(error.getStatus()).json({ message })
    }

    const message = error instanceof Error ? error.message : 'Unexpected error'
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ message })
  }

  private getRequestOrigin (req: Request) {
    const protocol = String(req.headers['x-forwarded-proto'] || req.protocol || 'http')
    const backendPort = Number(process.env.SERVER_PORT ?? 3030)
    const forwardedHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    const host = forwardedHost.includes(`:${backendPort}`)
      ? forwardedHost
      : `localhost:${backendPort}`
    return `${protocol}://${host}`
  }

  @Get('company-content')
  async getCompanyContent (@Query('companyId') companyId: string, @Query('site') site: string, @Query('locale') locale: string, @Res() res: Response) {
    try {
      const result = await this.contentManagementService.getCompanyContent(companyId, site, locale)
      return res.status(HttpStatus.OK).json(result)
    } catch (error) {
      return this.sendError(res, error)
    }
  }

  @Post('company-content')
  async saveCompanyContent (@Body() body: Record<string, any>, @Res() res: Response) {
    try {
      const result = await this.contentManagementService.saveCompanyContent(body)
      return res.status(HttpStatus.OK).json(result)
    } catch (error) {
      return this.sendError(res, error)
    }
  }

  @Get('company-media')
  async getCompanyMedia (@Query('companyId') companyId: string, @Query('site') site: string, @Query('locale') locale: string, @Req() req: Request, @Res() res: Response) {
    try {
      const result = await this.contentManagementService.getCompanyMedia(companyId, site, locale, this.getRequestOrigin(req))
      return res.status(HttpStatus.OK).json(result)
    } catch (error) {
      return this.sendError(res, error)
    }
  }

  @Post('company-media/upload')
  @UseInterceptors(AnyFilesInterceptor())
  async uploadCompanyMedia (@Req() req: Request, @UploadedFiles() files: UploadedMediaFile[], @Res() res: Response) {
    try {
      const input = this.contentManagementService.parseCompanyMediaInput((req as any).body || {}, files || [])
      input.locale = String(req.query?.locale || '')
      const result = await this.contentManagementService.saveCompanyMedia(input, this.getRequestOrigin(req))
      return res.status(HttpStatus.OK).json(result)
    } catch (error) {
      return this.sendError(res, error)
    }
  }
}
