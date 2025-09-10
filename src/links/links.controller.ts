/*
https://docs.nestjs.com/controllers#controllers
*/

import { Body, Controller, Get, Param, Post, Req, Res } from '@nestjs/common';
import { LinksService } from './links.service';
import { isNumber } from '@nestjs/common/utils/shared.utils';

import type { Request, Response } from 'express';

@Controller()
export class LinksController {
  constructor(private readonly linksService: LinksService) {}

  @Get(':id')
  async redirect(@Param('id') id: string, @Res() res: Response): Promise<void> {
    if (isNumber(id)) {
      res.redirect('http://localhost:3000/error/notfound');
      return;
    }

    await this.linksService.getLinks(id, res);
    return;
  }

  @Get('/error/notfound')
  notfound(): { message: string } {
    return { message: 'Link not found' };
  }

  @Post('/links/add')
  addLink(
    @Body('url') url: string,
    @Req() req: Request,
  ): Promise<{ id: string; shortUrl: string; url: string }> {
    return this.linksService.addLink(url, req);
  }
}
