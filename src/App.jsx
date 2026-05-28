
import styles from "./app.module.css";
import { useState, useEffect, useRef } from "react";
import Conversa from "./components/Conversa/Conversa";
import Mensagem from "./components/Mensagem/Mensagem";
import { socket } from "./socket";
import IconEnviar from "./assets/iconEnviar.svg";

const App = () => {
  const [conversas, setConversas] = useState([]);
  const [conversaAtual, setConversaAtual] = useState([]);
  const [mensagens, setMensagens] = useState([]);
  const boxConversa = useRef(null)

  useEffect(() => {



    if (!boxConversa.current) return;

    boxConversa.current.scrollTo({
      top: boxConversa.current.scrollHeight,
      behavior: "smooth"
    });

  }, [mensagens]);

  useEffect(() => {

    socket.emit("listar-conversas");

    console.log(conversas);
  }, []);

  useEffect(() => {
    socket.on("lista-conversas", (lista) => {
      setConversas(lista);
    });

    console.log(conversas);

    return () => {
      socket.off("lista-conversas");
    }

  }, []);

  useEffect(() => {

    socket.on(
      "atualizar-conversa",

      (conversaAtualizada) => {

        setConversas((prev) =>

          prev.map((conversa) =>

            conversa.id ===
              conversaAtualizada.id

              ? conversaAtualizada

              : conversa

          )

        );

      }
    );


    return () => {

      socket.off(
        "atualizar-conversa"
      );

    };

  }, []);

  useEffect(() => {

    socket.on(
      "nova-conversa",
      (novaConversa) => {

        setConversas((prev) => [

          
          novaConversa,
          ...prev

        ]);

      }
    );


    return () => {

      socket.off(
        "nova-conversa"
      );

    };

  }, []);

  const abrirConversa = (conversaId) => {

    setConversaAtual(conversaId);

    // entra na room
    let nome = "Atendente"
    socket.emit("entrar-conversa", { conversaId, nome });

    // busca mensagens
    socket.emit("buscar-mensagens", conversaId);

  };

  useEffect(() => {

    socket.on(
      "mensagens-conversa",
      (mensagens) => {
        setMensagens(mensagens);
      }
    );

    return () => socket.off("mensagens-conversa");

  }, []);

  useEffect(() => {

    socket.on(
      "receber-mensagem",
      (mensagem) => setMensagens((prev) => [...prev, mensagem])
    );

    return () => socket.off("receber-mensagem");

  }, []);


  // const [mensagens, setMensagens] = useState([]);
  const [value, setValue] = useState();




  const dadosConversaAtual = conversas.find(
    (conversa) => conversa.id === conversaAtual
  );

   const getHora = () => {
    const hora = new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return hora;
  }

   const enviarMensagem = (texto) => {
    const mensagem = {
      id: crypto.randomUUID(),
      idConversa: mensagens[0].idConversa,
      nome: "",
      autor: "atendente",
      tipo: "texto",
      conteudo: texto,
      hora: getHora(),
      data: "12/12/2012",
      botoes: []
    }


      socket.emit(
        "enviar-mensagem",
        mensagem
      );
  };

    const HandleEnvio = () => {
    if (!value.trim()) return;
    enviarMensagem(value);
    setValue("");
  }


  return (
    <div className={styles.app}>

      <header className={styles.header}>
        <h2>ChatBot Ekia - ADM</h2>
      </header>

      <div className={styles.main}>

        <aside className={styles.caixaEntrada}>

          {conversas.map((conversa, index) => (
            <Conversa key={index} dados={conversa}
              onClick={() => abrirConversa(conversa.id)} />
          ))}

        </aside>

        {conversaAtual && (
          <div className={styles.containerConversa}>

            <div className={styles.headerConversa}>
              {
                mensagens[0]?.nome
              }
            </div>

            <div className={styles.boxConversa} ref={boxConversa}>

              {mensagens?.map(
                (mensagem, index) => (
                  <Mensagem key={index} dados={mensagem} />
                )
              ) || "teste"}

            </div>

            <div className={styles.boxInput}>
              <textarea
                className={styles.input}
                rows={1}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    HandleEnvio();
                  }
                }}
              ></textarea>
              <button onClick={HandleEnvio}> 
                <img src={IconEnviar} alt="enviar" />  
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default App
