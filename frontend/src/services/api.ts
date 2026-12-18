import axios from 'axios';

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  status: 'ABERTO' | 'EM_ANDAMENTO' | 'CONCLUIDO';
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA';
  criadoEm: string;
}

export interface CreateChamadoDTO {
  titulo: string;
  descricao: string;
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA';
}

export const api = axios.create({
  baseURL: 'http://localhost:3000',
});
