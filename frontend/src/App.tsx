import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { api, type Chamado } from './services/api';
import { ChamadoForm } from './components/ChamadoForm';
import { ChamadoGrid } from './components/ChamadoGrid';
import './App.css';

export function App() {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [carregando, setCarregando] = useState(true);

  async function carregarChamados() {
    try {
      const response = await api.get<Chamado[]>('/chamados');
      setChamados(response.data);
    } catch (error) {
      console.error('Erro ao buscar chamados:', error);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarChamados();
  }, []);

  return (
    <div className="app-wrapper">
      <header className="topbar">
        <div className="topbar-content">
          <Monitor size={24} />
          <h1>Sistema Interno — Gestão de Chamados</h1>
        </div>
      </header>

      <main className="main-content">
        <ChamadoForm onSuccess={carregarChamados} />
        {carregando ? (
          <p className="loading">Carregando dados do servidor...</p>
        ) : (
          <ChamadoGrid chamados={chamados} onUpdate={carregarChamados} />
        )}
      </main>
    </div>
  );
}

export default App;
