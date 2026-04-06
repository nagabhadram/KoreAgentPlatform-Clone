import { View, Text, TextInput, Button } from 'react-native';
import { useState, useContext } from 'react';
import { useRouter } from 'expo-router';
import { AppContext } from '../context/AppContext';

export default function CreateAgent() {
  const [name, setName] = useState('');
  const router = useRouter();
  const { agents, setAgents } = useContext(AppContext);

  const saveAgent = () => {
  const newAgent = {
    id: Date.now().toString(),
    appId: 'default',
    name: name,
    instructions: '',
    model: 'gpt-4.1-mini'
  };

  setAgents([...agents, newAgent]);
  router.push('/agent-config');
};

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Create Agent</Text>

      <TextInput
        placeholder="Agent Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginTop: 20, padding: 10 }}
      />

      <Button title="Save Agent" onPress={saveAgent} />
    </View>
  );
}