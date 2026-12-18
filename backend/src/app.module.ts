import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChamadosModule } from './chamados/chamados.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root', // Coloque a senha do seu MySQL (ou deixe vazio se usar XAMPP padrão)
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
