import Footer from "../components/Footer.jsx";
import Headerlogado from "../components/Headerlogado.jsx";
import styles from "./../styles/AddStatus.module.css";


function AddStatus (){


    return (
        <div>
            < Headerlogado/>

            <div className={styles.countainer}>
                <h1>Adicionar Status</h1>
                <form className={styles.formulario}>
                    <div className={styles.pergunta}>
                        <label>Status:</label>
                        <input
                            placeholder="Digite o novo Status"
                            type="text"
                        />
                    </div>
                    <button>Cadastrar</button>

                </form>
            </div>

            <Footer />
        </div>
    );
}

export default AddStatus;