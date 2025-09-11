/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Response, Request } from 'express';

const prisma = new PrismaClient();
const hostname = process.env.HOSTNAME || 'localhost';

@Injectable()
export class LinksService {
  async getLinks(id: string, res: Response): Promise<void> {
    const link = await prisma.link.findUnique({
      where: { id: id },
    });

    res.redirect(link?.url || 'http://' + hostname + '/error/notfound');
    if (link != null) {
      await this.updateClicks(id);
    }
    return;
  }

  async updateClicks(id: string): Promise<void> {
    await prisma.link.update({
      where: { id: id },
      data: {
        clicks: {
          increment: 1,
        },
      },
    });
    return;
  }

  async addLink(
    url: string,
    req: Request,
  ): Promise<{ id: string; shortUrl: string; url: string }> {
    const uuid = Math.random().toString(36).substring(2);
    const link = await prisma.link.create({
      data: {
        id: uuid,
        url: url,
        clicks: 0,
        ipOrigin: req?.ip || 'unknown',
        shortUrl: 'http://' + hostname + '/' + uuid,
      },
    });

    return {
      id: link.id,
      shortUrl: link.shortUrl,
      url: link.url,
    };
  }
}
