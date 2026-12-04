import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: Number(configService.get<string>('DB_PORT', '3306')),
        username: configService.get<string>('DB_USERNAME', 'root'),
        password: configService.get<string>('DB_PASSWORD', ''),
        database: configService.get<string>('DB_NAME', 'parcial_db'),
        autoLoadEntities: true,
        synchronize: configService.get<string>('DB_SYNC') === 'true',
        logging: configService.get<string>('DB_LOGGING') === 'true',
        extra: {
          allowPublicKeyRetrieval:
            configService.get<string>(
              'DB_ALLOW_PUBLIC_KEY_RETRIEVAL',
              'true',
            ) !== 'false',
        },
        ...(configService.get<string>('DB_SSL') === 'true'
          ? { ssl: { rejectUnauthorized: false } }
          : {}),
      }),
    }),
  ],
})
export class DatabaseModule {}
