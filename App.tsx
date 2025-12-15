import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
    // 10.0.2.2 is the special alias to your host loopback interface (i.e., 127.0.0.1 on your development machine)
    // for the Android emulator.
    const localhost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
    const appUrl = `http://${localhost}:5173`;

    if (Platform.OS === 'web') {
        return (
            <View style={styles.container}>
                {/* @ts-ignore: React Native Web supports iframe tags but types might not be present */}
                <iframe
                    src={appUrl}
                    style={{ border: 'none', height: '100%', width: '100%' }}
                    title="Mobile Web View"
                />
                <StatusBar style="auto" />
            </View>
        );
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
