import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { api, type CreateChamadoDTO } from '../services/api';

interface ChamadoFormProps {
  onSuccess: () => void;
}

export function ChamadoForm({ onSuccess }: ChamadoFormProps) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prioridade, setPrioridade] = useState<'BAIXA' | 'MEDIA' | 'ALTA'>('MEDIA');
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!titulo.trim() || !descricao.trim()) return;

    setEnviando(true);
    try {
      const payload: CreateChamadoDTO = { titulo, descricao, prioridade };
      await api.post('/chamados', payload);
      setTitulo('');
      setDescricao('');
      setPrioridade('MEDIA');
      onSuccess();
    } catch (error) {
      console.error('Erro ao criar chamado:', error);
      alert('Não foi possível salvar o chamado. Verifique se o backend está rodando.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="card form-container" onSubmit={handleSubmit}>
      <h2>Novo Chamado</h2>

      <div className="form-row">
        <div className="form-group flex-2">
          <label htmlFor="titulo">Título do Problema</label>
          <input
            id="titulo"
            type="text"
            placeholder="Ex: Falha na conexão VPN"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="form-group flex-1">
          <label htmlFor="prioridade">Prioridade</label>
          <select
            id="prioridade"
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value as 'BAIXA' | 'MEDIA' | 'ALTA')}
          >
            <option value="BAIXA">Baixa</option>
            <option value="MEDIA">Média</option>
            <option value="ALTA">Alta</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="descricao">Descrição Detalhada</label>
        <textarea
          id="descricao"
          rows={3}
          placeholder="Descreva os detalhes para a equipe técnica..."
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn-primary" disabled={enviando}>
        <PlusCircle size={18} />
        {enviando ? 'Salvando...' : 'Abrir Chamado'}
      </button>
    </form>
  );
}
