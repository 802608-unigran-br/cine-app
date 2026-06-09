import { useNavigate } from 'react-router-dom';

export function NaoEncontrado() {
    const navigate = useNavigate();
    return <>
    <h1>
        O conteúdo não foi encontrado.
    </h1>
    <button onClick={() => navigate(-1)}>← Voltar</button>
    </>
}