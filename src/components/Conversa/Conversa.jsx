import styles from "./conversa.module.css";
import IconCliente from "../../assets/iconCliente.svg";

const Conversa = ({dados, onClick}) => {


    return(
        <button className={styles.conversa} onClick={onClick}>
            <img src={IconCliente} alt="icon cliente" />
            <div className={styles.boxTexto}>
                <p className={styles.nome}>
                    {dados.mensagens[dados.mensagens.length-1].nome}
                </p>
                <p className={styles.mensagem}>
                    {dados.mensagens[dados.mensagens.length-1].conteudo}
                </p>
                <span>{dados.data}</span>
            </div>
        </button>
    )
}

export default Conversa;