import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import styles from "../styles/EsqueciSenha.module.css";
import {Link} from "react-router-dom";

function EsqueciSenha() {

    return (
        <div>
            <Header />
            <div className={styles.countainer}>
                <form onSubmit={enviarCodigo} className={styles.formulinho}>
                    <h1 className={styles.titulo}>Esqueci minha senha</h1>

                    <div className={styles.campo}>
                        <label>Email:</label>
                        <input
                            type="email"
                            placeholder="Digite seu email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {mensagem && <p className={styles.sucesso}>{mensagem}</p>}
                    {erro && <p className={styles.erro}>{erro}</p>}

                    <div className={styles.botao}>
                        <Link to="/CodigoTrocaSenha">
                            <button className={styles.buttonn} type="submit">Enviar código de verificação</button>
                        </Link>

                    </div>
                </form>
            </div>
            <Footer />
        </div>
    );
}

export default EsqueciSenha;
