import React, { useState } from 'react';
import { Text, Pressable, LogBox } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';

export function BatButton() {

    const [pass, setPass] = useState('');
    function handleGenerateButton() {
        let p = generatePass(); 
        setPass(p)
    };


    function handleCopyToClipboard() {
        Clipboard.setStringAsync(pass);
    }
    return (
        <>
            <BatTextInput pass={pass} />
            <Pressable onPress={handleGenerateButton} style={styles.button}>
                <Text style={styles.text}>GENERATE</Text>
            </Pressable>

            <Pressable onPress={handleCopyToClipboard} style={styles.button}>
                <Text style={styles.text}>⚡COPY</Text>
            </Pressable>
        </>
    );
}