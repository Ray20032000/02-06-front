import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/Headerlogado.jsx";
import Footer from "../components/Footer.jsx";
import styles from "../styles/VisualizarUsuarios.module.css";

function VisualizarUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [busca, setBusca] = useState("");
    const [erro, setErro] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        buscarUsuarios();
    }, []);

    async function buscarUsuarios(nome = "") {
        try {
            const token = localStorage.getItem("token");
            const url = nome
                ? `http://localhost:5000/admin/buscar_nome?nome=${nome}`
                : "http://localhost:5000/usuarios";

            const resp = await fetch(url, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const data = await resp.json();

            if (resp.ok) {
                setUsuarios(data);
            } else {
                setErro(data.erro);
            }
        } catch {
            setErro("Erro ao conectar com a API");
        }
    }


    async function desbloquear(id) {
        const token = localStorage.getItem("token");
        const resp = await fetch(`http://localhost:5000/admin/desbloquear/${id}`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (resp.ok) buscarUsuarios(busca);
    }

    async function excluir(id) {
        if (!confirm("Tem certeza que deseja excluir este usuário?")) return;
        const token = localStorage.getItem("token");
        const resp = await fetch(`http://localhost:5000/excluir_usuario/${id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (resp.ok) buscarUsuarios(busca);
    }

    function handleBusca(e) {
        setBusca(e.target.value);
        buscarUsuarios(e.target.value);
    }

    return (
        <div>
            <HeaderLogado />

            <div className={styles.container}>
                <div className={styles.topo}>
                    <h1>Usuários</h1>
                    <button className={styles.voltar} onClick={() => navigate("/DashboardAdmin")}>
                        Voltar
                    </button>
                </div>
                <p className={styles.subtitulo}>Gerencie os usuários cadastrados no sistema</p>

                {erro && <p className={styles.erro}>{erro}</p>}

                <div className={styles.barraBusca}>
                    <input
                        type="text"
                        placeholder="Buscar por nome..."
                        value={busca}
                        onChange={handleBusca}
                    />
                </div>

                <table className={styles.tabela}>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Ações</th>
                    </tr>
                    </thead>
                    <tbody>
                    {usuarios.map((u) => (
                        <tr key={u.id_usuario}>
                            <td>{String(u.id_usuario).padStart(3, "0")}</td>
                            <td className={styles.nomeCell}>
                                <img
                                    src={`http://localhost:5000/uploads/usuarios/perfil_${u.id_usuario}.jpg`}
                                    alt="foto"
                                    className={styles.avatar}
                                    onError={(e) => {
                                        e.target.src = `https://ui-avatars.com/api/?name=${u.nome}&background=1a3a8f&color=fff`;
                                    }}
                                />
                                {u.nome}
                            </td>
                            <td>{u.email}</td>
                            <td>
                                    <span className={u.bloqueado ? styles.bloqueado : styles.ativo}>
                                        {u.bloqueado ? "Bloqueado" : "Ativo"}
                                    </span>
                            </td>
                            <td className={styles.acoes}>
                                {u.bloqueado ? (
                                    <button
                                        className={styles.btnDesbloquear}
                                        onClick={() => desbloquear(u.id_usuario)}
                                        title="Desbloquear"
                                    >
                                        🔓
                                    </button>
                                ) : (
                                    <span className={styles.btnDesativado} title="Usuário ativo">🔒</span>
                                )}
                                <button
                                    className={styles.btnExcluir}
                                    onClick={() => excluir(u.id_usuario)}
                                    title="Excluir"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <Footer />
        </div>
    );
}

export default VisualizarUsuarios;