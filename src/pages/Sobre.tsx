import { useNavigate } from 'react-router-dom';

export function Sobre() {
    const navigate = useNavigate();
    return <>
    <h1>
        Sobre.
    </h1>
    <button onClick={() => navigate(-1)}>← Voltar</button>
    </>
}