import { View, Text, TextInput } from 'react-native';
import { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function Settings() {
  const { apiKey, setApiKey } = useContext(AppContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>LLM API Key</Text>

      <TextInput
        placeholder="Enter OpenAI API Key"
        value={apiKey}
        onChangeText={setApiKey}
        style={{ borderWidth: 1, marginTop: 20, padding: 10 }}
      />
    </View>
  );
}