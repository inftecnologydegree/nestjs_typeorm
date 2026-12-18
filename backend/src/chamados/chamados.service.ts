import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateChamadoDto } from './dto/create-chamado.dto';
import { UpdateChamadoDto } from './dto/update-chamado.dto';
import { Chamado } from './entities/chamado.entity';

@Injectable()
export class ChamadosService {
  constructor(
    @InjectRepository(Chamado)
    private chamadoRepository: Repository<Chamado>,
  ) {}

  create(createChamadoDto: CreateChamadoDto) {
    const chamado = this.chamadoRepository.create(createChamadoDto);
    return this.chamadoRepository.save(chamado);
  }

  findAll() {
    return this.chamadoRepository.find({ order: { id: 'DESC' } });
  }

  findOne(id: number) {
    return this.chamadoRepository.findOneBy({ id });
  }

  async update(id: number, updateChamadoDto: UpdateChamadoDto) {
    await this.chamadoRepository.update(id, updateChamadoDto);
    return this.findOne(id);
  }

  remove(id: number) {
    return this.chamadoRepository.delete(id);
  }
}
