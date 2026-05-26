import 'dotenv/config';
import { ColumnOptions } from 'typeorm';

const databaseType = process.env.DATABASE_TYPE ?? 'sqlite';
const isSqlite = databaseType === 'sqlite';

export const uuidColumnType = isSqlite ? 'varchar' : 'uuid';
export const timestampColumnType = isSqlite ? 'datetime' : 'timestamptz';
export const jsonColumnType = isSqlite ? 'simple-json' : 'jsonb';
export const enumColumnType = isSqlite ? 'simple-enum' : 'enum';

export const jsonArrayColumn = (): ColumnOptions => ({
  type: jsonColumnType,
  default: isSqlite ? '[]' : () => "'[]'"
});
