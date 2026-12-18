import { Logger, Module } from '@nestjs/common';
import { databasePool } from '../travel/mysql-catalog';
import {
  InMemoryAccountRepository,
  MysqlAccountRepository,
  type AccountRepository,
} from './account-repository';
import { AuthController } from './auth.controller';
import { AuthGuard } from './auth.guard';
import { AuthService, sessionDays } from './auth.service';

/**
 * AUTH_STORAGE=memory: explicit dev/QA opt-in, accounts vanish on restart.
 * Otherwise MySQL when DATABASE_HOST is set; without a database every auth route answers 503.
 */
export function accountRepository(
  env: NodeJS.ProcessEnv = process.env,
  pool: () => ReturnType<typeof databasePool> = databasePool,
): AccountRepository | null {
  if (env.AUTH_STORAGE === 'memory') {
    new Logger('Auth').warn('AUTH_STORAGE=memory: dev only, accounts are lost on restart.');
    return new InMemoryAccountRepository();
  }
  try {
    return env.DATABASE_HOST ? new MysqlAccountRepository(pool()) : null;
  } catch {
    return null; // Incomplete DB config: stay unavailable instead of failing startup.
  }
}

@Module({
  controllers: [AuthController],
  providers: [
    {
      provide: AuthService,
      useFactory: () => new AuthService(accountRepository(), Date.now, sessionDays()),
    },
    AuthGuard,
  ],
  exports: [AuthService, AuthGuard],
})
export class AuthModule {}
