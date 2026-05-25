import React from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import { styles } from './BatButtonStyles';
import { generatePassword } from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = React.useState('');

    function handleGenerateButton() {
        const generatedToken = generatePassword();
        setPass(generatedToken);
    }

    async function handleCopyToClipboard() {
        if (!pass) {
            Alert.alert('Nada para copiar', 'Gere uma senha antes de copiar.');
            return;
        }

        await Clipboard.setStringAsync(pass);
        Alert.alert('Copiado', 'Senha copiada para a área de transferência.');
    }
    return (
        <View style={styles.container}>
            <BatTextInput value={pass} placeholder="Senha gerada" />

            <Pressable onPress={handleGenerateButton} style={styles.button}>
                <Text style={styles.text}>Gerar senha</Text>
            </Pressable>
            <Pressable
                onPress={handleCopyToClipboard}
                style={[styles.button]}
                disabled={!pass}
            >
                <Text style={styles.text}>✨ Copiar</Text>
            </Pressable>
        </View>
    );
}