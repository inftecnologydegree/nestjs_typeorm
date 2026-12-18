import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChamadosService } from './chamados.service';
import { ChamadosController } from './chamados.controller';
import { Chamado } from './entities/chamado.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Chamado])],
  controllers: [ChamadosController],
  providers: [ChamadosService],
})
export class ChamadosModule {}
