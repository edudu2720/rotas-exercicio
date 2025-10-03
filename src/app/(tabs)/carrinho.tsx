import { View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { router } from 'expo-router';

export default function Carrinho(){
    function pagamento(){
        router.navigate('/(tabs)/pagamento/12345')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Carrinho:</Text>
            <Image source={require("../../../assets/images/superman.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>DC Comics - Coleção de Graphic Novels n° 3</Text>
            <Text style={styles.desconto}>R$99,00</Text>
            <Text style={styles.preco}>R$39,99</Text>
            <TouchableOpacity style={styles.button} onPress={pagamento}>
                 <Text style={styles.titleButton}>Pagar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#7cb3d8",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32
    },
    title:{
        fontSize: 29,
        fontWeight:'bold',
        color: '#000',
        marginTop: 25
    },
    subtitle:{
        fontSize: 16,
        color: 'white'
    },
    desconto:{
        fontSize: 18,
        fontWeight: 'heavy',
        textDecorationLine: 'line-through',
        marginTop: -20,
        color: '#000'
    },
    preco:{
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000',
        marginTop: -40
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
    },
    image:{
        width: 350,
        height: 500,
    }
})