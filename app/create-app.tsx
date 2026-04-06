import { View, Text, TextInput, Button } from 'react-native';
import { useState, useContext } from 'react';
import { useRouter } from 'expo-router';
import { AppContext } from '../context/AppContext';

export default function CreateApp() {
  const [name, setName] = useState('');
  const router = useRouter();
  const { apps, setApps } = useContext(AppContext);

  const saveApp = () => {
    const newApp = {
      id: Date.now().toString(),
      name: name,
    };

    setApps([...apps, newApp]);
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Create New App</Text>

      <TextInput
        placeholder="App Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginTop: 20, padding: 10 }}
      />

      <Button title="Save App" onPress={saveApp} />
    </View>
  );
}