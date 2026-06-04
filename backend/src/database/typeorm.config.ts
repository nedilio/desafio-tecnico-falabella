import 'dotenv/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { Task } from '../tasks/entities/task.entity';

const dbPort = Number(process.env.DB_PORT ?? '5432');

const port = Number.isNaN(dbPort) ? 5432 : dbPort;

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port,
  username: process.env.DB_USERNAME ?? 'dev_user',
  password: process.env.DB_PASSWORD ?? 'dev_password',
  database: process.env.DB_NAME ?? 'task_db',
  entities: [Task],
  migrations: [`${__dirname}/migrations/*{.ts,.js}`],
  synchronize: false,
};

export function getTypeOrmModuleOptions(): TypeOrmModuleOptions {
  return {
    ...dataSourceOptions,
    autoLoadEntities: true,
  };
}

const appDataSource = new DataSource(dataSourceOptions);

export default appDataSource;
