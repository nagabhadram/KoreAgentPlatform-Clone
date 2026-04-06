import { View, Text, TextInput, Button, FlatList } from 'react-native';
import { useState, useContext, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import { sendMessage } from '../../services/llmService';

export default function Playground() {
  const { apiKey, selectedAgent, messages, setMessages } = useContext(AppContext);
  const [message, setMessage] = useState([]);
  const [chat, setChat] = useState([]);

  useEffect(() => {
    if (selectedAgent) {
      const agentMessages = messages.filter(
        msg => msg.agentId === selectedAgent.id
      );
      setChat(agentMessages);
    }
  }, [selectedAgent, messages]);

  const handleSend = async () => {
    if (!message || !selectedAgent) return;

    const userMessage = {
      agentId: selectedAgent.id,
      role: 'user',
      content: message
    };

    setMessages(prev => [...prev, userMessage]);

    const reply = await sendMessage(
      apiKey,
      selectedAgent.instructions,
      message
    );

    const botMessage = {
      agentId: selectedAgent.id,
      role: 'assistant',
      content: reply
    };

    setMessages(prev => [...prev, botMessage]);
    setMessage('');
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text>Agent: {selectedAgent?.name}</Text>

      <FlatList
        data={chat}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              marginVertical: 5,
              backgroundColor:
                item.role === 'user' ? '#DCF8C6' : '#EEE',
            }}
          >
            <Text>{item.content}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Type message..."
        value={message}
        onChangeText={setMessage}
        style={{ borderWidth: 1, padding: 10 }}
      />

      <Button title="Send" onPress={handleSend} />
    </View>
  );
}