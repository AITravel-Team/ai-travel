import { ContentController } from './content.controller';
import {plannerRecovery} from './planner-runtime';
import { FileCatalogRepository } from './file-catalog';
import { Module } from '@nestjs/common';
import { TravelController } from './travel.controller';
import { TravelService } from './travel.service';
import { databasePool, MysqlCatalogRepository, UnavailableCatalog } from './mysql-catalog';
import { configuredAdapter } from './configured-adapter';
import { APP_FILTER } from '@nestjs/core';
import { ApiExceptionFilter } from './api-exception.filter';

@Module({
  controllers: [TravelController, ContentController],
  providers: [
    { provide: APP_FILTER, useClass: ApiExceptionFilter },
    {
      provide: TravelService,
      useFactory: () => {
        const repository = process.env.CATALOG_SOURCE === 'mysql'
          ? new MysqlCatalogRepository(databasePool())
          : process.env.CATALOG_RELEASE_FILE
          ? new FileCatalogRepository(process.env.CATALOG_RELEASE_FILE)
          : process.env.DATABASE_HOST
          ? new MysqlCatalogRepository(databasePool())
          : new UnavailableCatalog();
        return new TravelService(repository, configuredAdapter(), Date.now, plannerRecovery());
      },
    },
  ],
  exports: [TravelService],
})
export class TravelModule {}
