import { TouchableHighlight, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';

const BotonR = ({icono, funcion, color = "#000000"}) => {

    return (
        <TouchableHighlight 
            style={styles.btnReproductor} 
            onPress={funcion}
        >
            <Ionicons 
                name={icono}
                size={28}
                color={color}
            />
        </TouchableHighlight>
    );
}

export default BotonR;


const styles = StyleSheet.create({
    btnReproductor:{
        width: 50,
        height: 50,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderColor: '#000000',
        borderWidth: 1,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems:'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 6, 
        elevation: 8,
    }
});