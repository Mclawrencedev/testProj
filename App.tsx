import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { App as WebApp } from './src/App';

export default function App() {
    // 10.0.2.2 is the special alias to your host loopback interface (i.e., 127.0.0.1 on your development machine)
    // for the Android emulator.
    const localhost = Platform.OS === 'android' ? '10.35.30.8' : 'localhost';
    const appUrl = `http://${localhost}:8081`;

    if (Platform.OS === 'web') {
        return <WebApp />;
    }

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: appUrl }}
                style={styles.webview}
            />
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    webview: {
        flex: 1,
    },
});
