import { LinksService } from './links/links.service';
import { LinksController } from './links/links.controller';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [LinksController, AppController],
  providers: [LinksService, AppService],
})
export class AppModule {}
