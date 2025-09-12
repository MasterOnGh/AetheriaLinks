/*
https://docs.nestjs.com/controllers#controllers
*/

import {
  BadRequestException,
  NotFoundException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  Res,
  Query,
} from '@nestjs/common';
import { LinksService } from './links.service';

import type { Request, Response } from 'express';

@Controller()
export class LinksController {
  constructor(private readonly linksService: LinksService) {}

  @Get(':id')
  async redirect(@Param('id') id: string, @Res() res: Response): Promise<void> {
    await this.linksService.getLink(id, res);
    return;
  }

  @Get('/error/notfound')
  notfound(): { message: string } {
    throw new NotFoundException("Le lien recherché n'existe pas.");
  }

  @Post('/links/add')
  addLink(
    @Body('url') url: string,
    @Req() req: Request,
  ): Promise<{ id: string; shortUrl: string; url: string }> {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      throw new BadRequestException(
        'URL doit commencer par http:// ou https://',
      );
    }
    return this.linksService.addLink(url, req);
  }

  @Get('/links/get')
  getLinks(
    @Query('limit') limit: number,
    @Query('offset') offset: number,
    @Query('key') key: string,
  ): Promise<{ id: string; shortUrl: string; url: string; clicks: number }[]> {
    if (
      key.trim() != process.env.KEY_SPECIAL_REQUEST ||
      !key ||
      process.env.KEY_SPECIAL_REQUEST === undefined
    ) {
      throw new BadRequestException(
        'Clé invalide ou manquante. Vérifier votre requête ou le fichier .env',
      );
    }
    return this.linksService.getLinks(limit, offset);
  }
}
