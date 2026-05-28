
import styles from "./mensagem.module.css";

const Mensagem = ({dados}) => {
    return (
        <div className={styles.boxMensagem}>

            <p className={styles.mensagemTexto}
                style={{
                    backgroundColor: dados.autor != "cliente" ? "#37677e" : "#1989bd",
                    float: dados.autor != "cliente" ? "right" : "left",
                }}>
                {dados.conteudo}
                <br />
                <span>{dados.hora}</span>
            </p>
        </div>
    )
}

export default Mensagem;