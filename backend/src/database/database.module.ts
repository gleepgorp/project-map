import { Global, Module } from '@nestjs/common';
import { getDrizzleConnection } from './connection';

export const DRIZZLE = Symbol('DRIZZLE');

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE,
      useFactory: async () => {
        return getDrizzleConnection();
      },
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule {}
