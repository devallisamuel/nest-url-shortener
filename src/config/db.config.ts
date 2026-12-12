import { ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';
import { UrlShortenerEntity } from '../entity/url-shortener.entity';

export const  getDbOptions = (config: ConfigService): DataSourceOptions => ({
  type: 'postgres',
  host: config.get<string>('DB_HOST', 'localhost'),
  port: Number(config.get('DB_PORT', 5432)),
  username: config.get<string>('DB_USERNAME'),
  password: String(config.get<string>('DB_PASSWORD')),
  database: config.get<string>('DB_NAME'),
  entities: [UrlShortenerEntity],
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
});
