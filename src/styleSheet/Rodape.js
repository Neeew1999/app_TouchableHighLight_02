import React from "react";
import { View, Text } from "react-native";
import { estilos } from "./estilos";

function Rodape() {
    return (
        <View style={estilos.rodape}>
            <Text style={estilos.rodTexto}>New Cleiton</Text>
            <Text style={estilos.rodTexto}>{'<09/04/2026>'}</Text>
        </View>
    );
}

export default Rodape;
