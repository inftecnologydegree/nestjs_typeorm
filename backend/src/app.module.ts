import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChamadosModule } from './chamados/chamados.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'sistema_interno_db',
      autoLoadEntities: true,
      synchronize: true,
       extra: {
        allowPublicKeyRetrieval: true,
      },
    }),
    ChamadosModule,
  ],
})
export class AppModule {}
