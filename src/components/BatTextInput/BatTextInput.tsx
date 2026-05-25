import React from 'react';
import { TextInput } from 'react-native';

import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
  value: string;
  placeholder?: string;
  editable?: boolean;
}

export function BatTextInput(props: BatTextInputProps) {
  return (
    <TextInput
      style={styles.inputer}
      placeholder={props.placeholder ?? 'Senha segura'}
      placeholderTextColor="#555"
      value={props.value}
      editable={props.editable ?? false}
      selectTextOnFocus
      textContentType="none"
      autoCapitalize="none"
      autoCorrect={false}
    />
  );
}