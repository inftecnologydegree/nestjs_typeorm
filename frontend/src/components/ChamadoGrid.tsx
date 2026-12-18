import { Trash2, CheckCircle, Clock } from 'lucide-react';
import { api, type Chamado } from '../services/api';

interface ChamadoGridProps {
  chamados: Chamado[];
  onUpdate: () => void;
}

export function ChamadoGrid({ chamados, onUpdate }: ChamadoGridProps) {
  async function alterarStatus(id: number, novoStatus: Chamado['status']) {
    try {
      await api.patch(`/chamados/${id}`, { status: novoStatus });
      onUpdate();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    }
  }

  async function excluirChamado(id: number) {
    if (!confirm('Deseja realmente excluir este chamado?')) return;
    try {
      await api.delete(`/chamados/${id}`);
      onUpdate();
    } catch (error) {
      console.error('Erro ao excluir chamado:', error);
    }
  }

  return (
    <div className="card grid-container">
      <div className="grid-header">
        <h2>Chamados Registrados ({chamados.length})</h2>
      </div>

      {chamados.length === 0 ? (
        <p className="empty-state">Nenhum chamado cadastrado no momento.</p>
      ) : (
        <div className="table-responsive">
          <table className="data-grid">
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Descrição</th>
                <th>Prioridade</th>
                <th>Status</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {chamados.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="fw-bold">{item.titulo}</td>
                  <td className="desc-cell">{item.descricao}</td>
                  <td>
                    <span className={`badge prioridade-${item.prioridade.toLowerCase()}`}>
                      {item.prioridade}
                    </span>
                  </td>
                  <td>
                    <span className={`badge status-${item.status.toLowerCase()}`}>
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{new Date(item.criadoEm).toLocaleDateString('pt-BR')}</td>
                  <td className="actions-cell">
                    {item.status !== 'EM_ANDAMENTO' && item.status !== 'CONCLUIDO' && (
                      <button
                        title="Iniciar Atendimento"
                        className="btn-icon btn-warn"
                        onClick={() => alterarStatus(item.id, 'EM_ANDAMENTO')}
                      >
                        <Clock size={16} />
                      </button>
                    )}
                    {item.status !== 'CONCLUIDO' && (
                      <button
                        title="Concluir Chamado"
                        className="btn-icon btn-success"
                        onClick={() => alterarStatus(item.id, 'CONCLUIDO')}
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button
                      title="Excluir"
                      className="btn-icon btn-danger"
                      onClick={() => excluirChamado(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
