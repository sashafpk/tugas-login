import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import auth from '@react-native-firebase/auth';
import { storage as mmkvStorage } from '../storage/storage'; 

const CHAT_HISTORY_KEY = 'chat_history_offline'; 
const ChatScreen = ({ onLogout }) => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);

  const user = auth().currentUser;
  const userEmail = user ? user.email : 'Anonymous';

  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = () => {
    try {
      const savedChat = mmkvStorage.getString(CHAT_HISTORY_KEY);
      if (savedChat) {
        setMessages(JSON.parse(savedChat));
      }
    } catch (error) {
      console.log('Gagal load chat:', error);
    }
  };

  const saveChatToMMKV = (currentMessages) => {
    try {
      mmkvStorage.set(CHAT_HISTORY_KEY, JSON.stringify(currentMessages));
    } catch (error) {
      console.log('Gagal simpan chat:', error);
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now().toString(), 
      text: inputText,
      sender: userEmail,
      timestamp: new Date().toLocaleTimeString(), 
    };

    const updatedMessages = [newMessage, ...messages];
    
    setMessages(updatedMessages);
    
    saveChatToMMKV(updatedMessages);
    
    setInputText('');
  };

  const handleLogout = () => {
    auth().signOut();
    onLogout();
  };

  const renderItem = ({ item }) => {
    const isMe = item.sender === userEmail;

    return (
      <View style={[
        styles.bubble, 
        isMe ? styles.bubbleRight : styles.bubbleLeft
      ]}>
        <Text style={styles.sender}>{item.sender}</Text>
        <Text style={isMe ? styles.textRight : styles.textLeft}>{item.text}</Text>
        <Text style={styles.time}>{item.timestamp}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat Offline</Text>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>

      {/* Daftar Pesan */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        inverted={true} 
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Input Chat */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ketik pesan..."
          placeholderTextColor="#888"
        />
        <Button title="Kirim" onPress={handleSend} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 15, backgroundColor: '#fff', elevation: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  
  inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#fff', alignItems: 'center', borderTopWidth: 1, borderColor: '#eee' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 8, marginRight: 10, color: '#000', backgroundColor: '#fff' },
  
  bubble: { maxWidth: '80%', padding: 10, borderRadius: 10, marginBottom: 10 },
  bubbleRight: { alignSelf: 'flex-end', backgroundColor: '#DCF8C6', borderBottomRightRadius: 0 }, // Hijau WhatsApp
  bubbleLeft: { alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 0 }, // Putih
  
  textRight: { color: '#000', fontSize: 16 },
  textLeft: { color: '#000', fontSize: 16 },
  sender: { fontSize: 10, color: '#555', marginBottom: 2, fontWeight: 'bold' },
  time: { fontSize: 10, color: '#888', alignSelf: 'flex-end', marginTop: 4 }
});

export default ChatScreen;