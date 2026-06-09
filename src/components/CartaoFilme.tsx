import type { Filme } from '../types/filme';
import { Link } from 'react-router-dom';

interface CartaoFilmeProps {
  filme: Filme;
}

function CartaoFilme({ filme }: CartaoFilmeProps) {
  return (
    <div className="card-filme">
      <div className="card-capa">🎞️</div>
      <div className="card-info">
        <h3>{filme.titulo}</h3>
        <h5>{filme.ano}</h5>
        <h4 className="badge-genero">{filme.genero}</h4>

        {/* MISSÃO: Link para /filme/{id} */}
        <Link to={`/filme/${filme.id}`} className="btn-ver">
          Ver detalhes →
        </Link>
      </div>
    </div>
  );
}

export default CartaoFilme;