import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    appContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: '#333333',
        

     

    },
    logoContainer: {
        flexDirection: "column",
        alignSelf: "center",
        justifyContent: "center",
        borderColor: '#fff',
        borderWidth: 2,
        marginBottom: 60,
        paddingTop: 20,
        backgroundColor: '#4D4D4D',
    },
    inputContainer: {
        width: '80%',
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
    }
});

export default styles;