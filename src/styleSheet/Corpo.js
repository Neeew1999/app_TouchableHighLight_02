import React, { useState } from "react";
import { View, Text, TouchableHighlight } from "react-native";
import { estilos } from "./estilos";

function Corpo() {
    const [clicado, setClicado] = useState(false);

    function alteraState() {
        setClicado(!clicado);
    }

    return (
        <View style={[estilos.corpo, { backgroundColor: clicado ? '#808080' : 'white' }]}>
            <Text style={estilos.corpoTitulo}>UseState</Text>
            <Text style={estilos.corpoMensagem}>
                {clicado
                    ? 'A cor do fundo do Componente Conteudo foi trocada para cinza. Clique novamente fpara voltar ao estado inicial.'
                    : 'Clique no Botão para trocar a cor do fundo da tela!'}
            </Text>
            <TouchableHighlight
                style={estilos.botao}
                onPress={alteraState}
                underlayColor="#aa0000"
            >
                <Text style={estilos.botaoTexto}>CLIQUE AQUI</Text>
            </TouchableHighlight>
            {clicado && <Text style={estilos.textoRealTime}>Texto inserido em tempo real</Text>}
        </View>
    );
}

export default Corpo;
