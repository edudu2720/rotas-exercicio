import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function Home(){

    function verCatalogo(){
        router.navigate('/(tabs)')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}> Bem-vindo ao site oficial da DC</Text>
            <Text style={styles.subtitle}> VERDADE, JUSTIÇA E UM AMANHÃ MELHOR! A DC é o lar dos maiores super-heróis do mundo, CONFIRA:</Text>
            <TouchableOpacity style={styles.button} onPress={verCatalogo}>
                <Text style={styles.titleButton}>Catálogo</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.back()}>
                <Text>Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#7cb3d8",
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        padding:60
    },
    title:{
        fontSize: 22,
        fontWeight:'bold',
        textAlign: 'center',
        color: '#000'
    },
    subtitle:{
        fontSize: 16,
        textAlign: 'center',
        color: 'white'
    },
    titleButton:{
        fontSize: 22,
        fontWeight:'bold',
        textAlign: 'center',
        color: '#fff'
    },
    button:{
        backgroundColor: '#147cc2',
        paddingVertical: 10,
        paddingHorizontal: 32,
        borderRadius: 10,
    }
})