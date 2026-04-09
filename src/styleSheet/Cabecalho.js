import React from "react";
import { View, Text, Image } from "react-native";
import { estilos } from "./estilos";

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <Text style={estilos.cabTitulo}>DSV - MOBILE</Text>
            <Image source={require('../../img/noticia1.png')} style={estilos.cabImagem} />
        </View>
    );
}

export default Cabecalho;
