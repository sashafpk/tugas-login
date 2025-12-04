import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, Text } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import { storage, IS_LOGGED_IN_KEY } from './src/storage/storage';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  // const checkLoginStatus = () => {
  //   const userLoggedIn = storage.getBoolean(IS_LOGGED_IN_KEY);
  //   setIsLoggedIn(userLoggedIn);
  //   setCheckingAuth(false);
  // };
  const checkLoginStatus = () => {
    try {
      const userLoggedIn = storage.getBoolean(IS_LOGGED_IN_KEY) ?? false;
      console.log('Status login:', userLoggedIn);
      setIsLoggedIn(userLoggedIn);
    } catch (e) {
      console.log('Gagal ambil data login dari MMKV:', e);
      setIsLoggedIn(false); 
      } finally {
        setCheckingAuth(false); 
        }
};



  if (checkingAuth) {
    return <SafeAreaView><Text>Loading...</Text></SafeAreaView>;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      
      {/* Logika Perpindahan Layar Sederhana */}
      {isLoggedIn ? (
        <HomeScreen onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
    
    </SafeAreaView>
  );
};

export default App;