import { Module, Global } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

/**
 * Global database module that registers MongoDB connection.
 * Uses MONGO_URI; if MONGO_DB_NAME is set, forces connection to that database
 * (e.g. projectDB for collection projectRecommender).
 */
@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => {
        const uri = config.getOrThrow<string>('MONGO_URI');
        const dbName = config.get<string>('MONGO_DB_NAME');
        return {
          uri,
          ...(dbName ? { dbName } : {}),
        };
      },
      inject: [ConfigService],
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
