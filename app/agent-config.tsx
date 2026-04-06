import { View, Text, TextInput, Button } from 'react-native';
import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useRouter } from 'expo-router';

export default function AgentConfig() {
  const [instructions, setInstructions] = useState('');
  const { agents, setAgents } = useContext(AppContext);
  const router = useRouter();

  const saveInstructions = () => {
    const updatedAgents = agents.map(agent =>
      agent.id === agents[agents.length - 1].id
        ? { ...agent, instructions }
        : agent
    );

    setAgents(updatedAgents);
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Agent Instructions</Text>

      <TextInput
        placeholder="Enter agent instructions..."
        value={instructions}
        onChangeText={setInstructions}
        multiline
        style={{
          borderWidth: 1,
          marginTop: 20,
          padding: 10,
          height: 150
        }}
      />

      <Button title="Save Instructions" onPress={saveInstructions} />
    </View>
  );
}