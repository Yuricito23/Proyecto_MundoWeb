import React, { useState, useRef, useEffect } from 'react';
import './ChatWidget.css';

const ChatWidget = () => {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([
    { rol: 'bot', texto: '¡Hola! Soy tu asistente virtual. Puedo consultarte sobre la asistencia de hoy o las deudas pendientes de tus hijos. ¿En qué te ayudo?' }
  ]);
  const [input, setInput] = useState('');
  const [cargando, setCargando] = useState(false);
  
  // Referencia para hacer scroll automático al final del chat
  const finChatRef = useRef(null);

// --- VALIDACIÓN DE ROL ---
  // Leemos el usuario del localStorage
  const userStr = localStorage.getItem('usuario');
  const usuario = userStr ? JSON.parse(userStr) : null;
  
  // Si el usuario NO es apoderado (id_rol !== 3), retornamos null (no renderiza nada)
  if (!usuario || usuario.id_rol !== 3) {
    return null; 
  }

  useEffect(() => {
    // Hacer scroll hacia abajo cada vez que hay un mensaje nuevo
    if (finChatRef.current) {
      finChatRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mensajes]);

  const enviarMensaje = async (e) => {
    // Preparamos el historial (solo los últimos 5 mensajes para no gastar muchos tokens)
  const historialParaIA = mensajes
    .slice(-5) // Tomamos los últimos 5
    .map(m => ({ role: m.rol === 'user' ? 'user' : 'assistant', content: m.texto }));

    e.preventDefault();
    if (!input.trim() || cargando) return;

    const mensajeUsuario = input;
    setInput('');
    
    // 1. Agregar mensaje del usuario y un mensaje vacío del bot que iremos llenando
    setMensajes(prev => [...prev, { rol: 'user', texto: mensajeUsuario }, { rol: 'bot', texto: '' }]);
    setCargando(true);

    try {
      const token = localStorage.getItem('token');
      
      const res = await fetch('http://localhost:5000/api/asistente/chat', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ 
          mensaje: mensajeUsuario,
          historial: historialParaIA
         })
      });

      if (!res.ok) throw new Error('Error en el servidor');

      // 2. Leer el stream de respuesta
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let textoAcumulado = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        // Decodificar el fragmento recibido
        const chunk = decoder.decode(value);
        const lineas = chunk.split('\n\n');

        for (const linea of lineas) {
          if (linea.startsWith('data: ')) {
            const dataStr = linea.replace('data: ', '');
            
            if (dataStr === '[DONE]') break;

            try {
              const dataObj = JSON.parse(dataStr);
              textoAcumulado += dataObj.texto;
              
              // 3. Actualizar el estado en tiempo real (simulando efecto de escritura)
              setMensajes(prev => {
                const nuevos = [...prev];
                nuevos[nuevos.length - 1].texto = textoAcumulado;
                return nuevos;
              });
            } catch (e) {
              console.error("Error parseando JSON del stream", e);
            }
          }
        }
      }
    } catch (error) {
      setMensajes(prev => {
        const nuevos = [...prev];
        nuevos[nuevos.length - 1].texto = 'Lo siento, hubo un problema de conexión.';
        return nuevos;
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      {/* BOTÓN FLOTANTE */}
      {!abierto && (
        <button className="chat-fab" onClick={() => setAbierto(true)}>
          💬
        </button>
      )}

      {/* VENTANA DEL CHAT */}
      {abierto && (
        <div className="chat-window">
          <div className="chat-header">
            <h4>Asistente Virtual</h4>
            <button className="btn-cerrar-chat" onClick={() => setAbierto(false)}>✖</button>
          </div>

          <div className="chat-body">
            {mensajes.map((msg, index) => (
              <div key={index} className={`chat-bubble ${msg.rol === 'bot' ? 'bot' : 'user'}`}>
                {msg.texto}
                {/* Cursor parpadeante si es el último mensaje y se está cargando */}
                {cargando && index === mensajes.length - 1 && <span className="cursor-blink">|</span>}
              </div>
            ))}
            <div ref={finChatRef}></div>
          </div>

          <form className="chat-footer" onSubmit={enviarMensaje}>
            <input 
              type="text" 
              placeholder="Escribe tu consulta..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={cargando}
            />
            <button type="submit" disabled={cargando || !input.trim()}>Enviar</button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;