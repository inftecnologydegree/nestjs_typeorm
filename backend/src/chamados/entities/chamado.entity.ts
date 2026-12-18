import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('chamados')
export class Chamado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  titulo: string;

  @Column('text')
  descricao: string;

  @Column({ default: 'ABERTO' })
  status: string;

  @Column({ default: 'MEDIA' })
  prioridade: string;

  @CreateDateColumn()
  criadoEm: Date;
}
