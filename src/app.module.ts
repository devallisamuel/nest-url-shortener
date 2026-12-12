import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UrlShortenerEntity } from './entity/url-shortener.entity';
import { getDbOptions } from './config/db.config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...getDbOptions(config),
        synchronize: false,
      }),
    }),
    TypeOrmModule.forFeature([UrlShortenerEntity]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
