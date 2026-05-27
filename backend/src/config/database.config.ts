import { registerAs } from '@nestjs/config';

export default registerAs('database', () => {
  const type = (process.env.DATABASE_TYPE ?? 'sqlite') as 'sqlite' | 'postgres';

  return {
    type,
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: Number(process.env.DATABASE_PORT ?? 5432),
    username: process.env.DATABASE_USER ?? process.env.DATABASE_USERNAME ?? 'postgres',
    password: process.env.DATABASE_PASSWORD ?? 'postgres',
    database:
      type === 'sqlite'
        ? process.env.DATABASE_PATH ?? 'data/cognexia-safar-dev.sqlite'
        : process.env.DATABASE_NAME ?? 'cognexia_safar',
    synchronize: (process.env.DATABASE_SYNC ?? 'true') === 'true',
    logging: (process.env.DATABASE_LOGGING ?? 'false') === 'true',
    ssl: (process.env.DATABASE_SSL ?? 'false') === 'true'
  };
});
