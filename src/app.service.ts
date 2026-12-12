import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'crypto';
import { UrlShortenerEntity } from './entity/url-shortener.entity';
import { Repository } from 'typeorm';
import { CreateUrlDto } from './dto/create-url.dto';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  constructor(
    @InjectRepository(UrlShortenerEntity)
    private readonly urlShortenerRepository: Repository<UrlShortenerEntity>,
  ) {}

  async getUrl(short_code: string): Promise<string> {
    try {
      const row = await this.urlShortenerRepository.findOne({
        where: {
          short_code,
        },
      });

      if (!row) throw new BadRequestException('Invalid Url');

      this.logger.log('url fetched:', row.url);
      return row.url;
    } catch (error) {
      this.logger.error('An error occured:', error);
      throw new BadRequestException('An error occured:');
    }
  }

  async createUrl(createUrlDto: CreateUrlDto): Promise<string> {
    try {
      if (!createUrlDto.short_code) {
        const shortCode = randomBytes(5).toString('base64url').slice(0, 7);
        createUrlDto.short_code = shortCode;
      }
      const created = this.urlShortenerRepository.create(createUrlDto);
      const savedRow = await this.urlShortenerRepository.save(created);
      if (!savedRow)
        throw new InternalServerErrorException('Unable to create url');

      this.logger.log('url saved:', savedRow);
      return savedRow.short_code;
    } catch (error) {
      this.logger.error('An error occured:', error);
      throw new BadRequestException('An error occured:');
    }
  }
}
