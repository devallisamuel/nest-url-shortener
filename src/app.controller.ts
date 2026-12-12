import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { AppService } from './app.service';
import { CreateUrlDto } from './dto/create-url.dto';

@ApiTags('urls')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(':short_code')
  @ApiOperation({
    summary: 'Resolve a short code',
    description: 'Returns the original URL for the given short code.',
  })
  @ApiParam({
    name: 'short_code',
    description: 'The short code to look up',
    example: 'abc1234',
  })
  @ApiOkResponse({
    description: 'The original URL',
    schema: { type: 'string', example: 'https://example.com' },
  })
  @ApiBadRequestResponse({ description: 'Unknown short code' })
  async getUrl(@Param('short_code') short_code: string): Promise<string> {
    return this.appService.getUrl(short_code);
  }

  @Post()
  @ApiOperation({
    summary: 'Create a short URL',
    description:
      'Stores the URL and returns its short code. A random code is generated if none is supplied.',
  })
  @ApiCreatedResponse({
    description: 'The short code',
    schema: { type: 'string', example: 'abc1234' },
  })
  @ApiBadRequestResponse({
    description: 'Invalid body, or the url / short_code already exists',
  })
  async createUrl(@Body() createUrlDto: CreateUrlDto): Promise<string> {
    return this.appService.createUrl(createUrlDto);
  }
}
