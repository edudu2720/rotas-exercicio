import { View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import { router } from 'expo-router';

export default function Produtos(){
    function carrinho(){
        router.navigate('/(tabs)/carrinho')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>DC COMICS:</Text>
            <Image source={require("../../../assets/images/batman.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>DC Comics - Coleção de Graphic Novels n° 43</Text>
            <Image source={require("../../../assets/images/flash.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>DC Comics - Coleção de Graphic Novels n° 44</Text>
            <Image source={require("../../../assets/images/superman.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>DC Comics - Coleção de Graphic Novels n° 3</Text>
            <TouchableOpacity style={styles.button} onPress={carrinho}>
                <Text style={styles.textButton}>Adicionar Produto</Text>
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
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32
    },
    title:{
        fontSize: 29,
        fontWeight:'bold',
        color: '#000',
    },
    subtitle:{
        fontSize: 16,
        color: 'white'
    },
    textButton:{
        fontSize: 18,
        color: '#fff'
    },
    button:{
        backgroundColor: '#147cc2',
        paddingVertical: 10,
        paddingHorizontal: 32,
        borderRadius: 10
    },
    image:{
        width: 90,
        height: 120,
    }
})