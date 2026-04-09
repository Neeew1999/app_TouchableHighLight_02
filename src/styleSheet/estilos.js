import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 25,
    },
    cabecalho: {
        flex: 0.4,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        paddingVertical: 15,
    },
    cabTitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111',
        marginBottom: 12,
    },
    cabImagem: {
        width: 210,
        height: 135,
        borderWidth: 2,
        borderColor: '#000',
    },
    corpo: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    corpoTitulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#cc0000',
        marginBottom: 16,
    },
    corpoMensagem: {
        fontSize: 13,
        color: '#cc6600',
        textAlign: 'center',
        marginBottom: 28,
    },
    botao: {
        backgroundColor: '#cc0000',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 6,
        elevation: 3,
    },
    botaoTexto: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 15,
        letterSpacing: 1,
    },
    textoRealTime: {
        marginTop: 22,
        fontSize: 13,
        color: '#333',
    },
    rodape: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    rodTexto: {
        fontSize: 13,
        color: '#555',
    },
});

export { estilos };
