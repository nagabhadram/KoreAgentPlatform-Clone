import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function AgentsScreen() {
  const router = useRouter();
  const { agents, setSelectedAgent } = useContext(AppContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button
        title="Create Agent"
        onPress={() => router.push('/create-agent')}
      />

      <FlatList
        data={agents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectedAgent(item);
              router.push('/playground');
            }}
          >
            <View style={{ padding: 15, borderWidth: 1, marginTop: 10 }}>
              <Text>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}