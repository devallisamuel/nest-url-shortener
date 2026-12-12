import { DataSource, DataSourceOptions } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { getDbOptions } from './config/db.config';
import 'dotenv/config';

export default new DataSource(getDbOptions(new ConfigService()));
