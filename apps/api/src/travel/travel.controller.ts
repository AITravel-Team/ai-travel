import { Body, Controller, Get, Inject, Param, Post, Query, HttpCode } from '@nestjs/common';
import { checkRequestValid, proposalRequestValid } from './dto';
import { TravelService, apiError } from './travel.service';

@Controller('v1')
export class TravelController {
  constructor(@Inject(TravelService) private readonly travel: TravelService) {}
  @Get('catalog')
  async list(@Query() query: Record<string, string>) {
    if (Object.values(query).some((v) => typeof v !== 'string')) apiError(400, 'QUERY_INVALID');
    if (Object.keys(query).some((k) => !['datasetVersion', 'cursor', 'limit'].includes(k)))
      apiError(400, 'QUERY_INVALID');
    const limit = query.limit === undefined ? 20 : Number(query.limit),
      cursor = query.cursor === undefined ? 0 : Number(query.cursor);
    if (
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 50 ||
      !Number.isSafeInteger(cursor) ||
      cursor < 0
    )
      apiError(400, 'QUERY_INVALID');
    if (query.datasetVersion && !/^[A-Za-z0-9_-]{1,64}$/.test(query.datasetVersion))
      apiError(400, 'QUERY_INVALID');
    const r = await this.travel.catalog(query.datasetVersion);
    return {
      datasetVersion: r.releaseId,
      manifestHash: r.manifestHash,
      items: r.pois.slice(cursor, cursor + limit),
      nextCursor: cursor + limit < r.pois.length ? String(cursor + limit) : null,
    };
  }
  @Get('catalog/:poiId')
  async detail(@Param('poiId') poiId: string, @Query() query: Record<string, string>) {
    if (Object.values(query).some((v) => typeof v !== 'string')) apiError(400, 'QUERY_INVALID');
    if (
      Object.keys(query).some((k) => k !== 'datasetVersion') ||
      !/^[A-Za-z0-9_-]{1,64}$/.test(poiId)
    )
      apiError(400, 'QUERY_INVALID');
    const r = await this.travel.catalog(query.datasetVersion),
      poi = r.pois.find((p) => p.id === poiId);
    if (!poi) apiError(404, 'POI_NOT_FOUND');
    return { datasetVersion: r.releaseId, manifestHash: r.manifestHash, poi };
  }
  @Post('itineraries/proposals')
  @HttpCode(200)
  proposal(@Body() body: unknown) {
    if (!proposalRequestValid(body)) apiError(422, 'INPUT_INVALID');
    return this.travel.generate(body);
  }
  @Post('itineraries/checks')
  @HttpCode(200)
  check(@Body() body: unknown) {
    if (!checkRequestValid(body)) apiError(422, 'INPUT_INVALID');
    return this.travel.check(body);
  }
}
