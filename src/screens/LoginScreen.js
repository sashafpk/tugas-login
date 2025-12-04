import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import auth from '@react-native-firebase/auth'; 
import { storage, USER_ID_KEY, IS_LOGGED_IN_KEY } from '../storage/storage'; 

const LoginScreen = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan Password tidak boleh kosong');
      return;
    }

    setLoading(true);
    console.log("Email yang dikirim:", email);
    console.log("Password yang dikirim:", password);

    try {
      const userCredential = await auth().signInWithEmailAndPassword(email.trim(), password.trim());

      const user = userCredential.user;
      if (storage) {
          storage.set(USER_ID_KEY, user.uid);
          storage.set(IS_LOGGED_IN_KEY, true);
      }

      Alert.alert('Berhasil', 'Login sukses!');
      onLoginSuccess();

    } catch (error) {
      console.log('Firebase Error:', error);
      
      let errorMessage = 'Login gagal.';
      if (error.code === 'auth/email-already-in-use') errorMessage = 'Email sudah terdaftar. Coba ganti Mode ke Login Biasa.';
      if (error.code === 'auth/invalid-email') errorMessage = 'Format email salah.';
      if (error.code === 'auth/user-not-found') errorMessage = 'User tidak ditemukan.';
      if (error.code === 'auth/wrong-password') errorMessage = 'Password salah.';
      if (error.code === 'auth/invalid-credential') errorMessage = 'Email atau Password salah.';
      
      Alert.alert('Gagal', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Mahasiswa</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#888"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#888"
      />

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Button title="Masuk" onPress={handleLogin} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 15, borderRadius: 5, color: '#000' },
});

export default LoginScreen;