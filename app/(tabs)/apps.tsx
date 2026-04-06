import { View, Text, Button, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function AppsScreen() {
  const router = useRouter();
  const { apps } = useContext(AppContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Create App" onPress={() => router.push('/create-app')} />

      <FlatList
        data={apps}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 15, borderWidth: 1, marginTop: 10 }}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}