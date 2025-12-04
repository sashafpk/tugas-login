import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, ActivityIndicator } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { storage, IS_LOGGED_IN_KEY, USER_ID_KEY } from '../storage/storage';

const HomeScreen = ({ onLogout }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const subscriber = firestore()
      .collection('mahasiswa') 
      .onSnapshot(querySnapshot => {
        const studentsArray = [];
        
        if (querySnapshot) {
          querySnapshot.forEach(documentSnapshot => {
            studentsArray.push({
              ...documentSnapshot.data(),
              key: documentSnapshot.id,
            });
          });
        }
        
        setStudents(studentsArray);
        setLoading(false);
      }, error => {
        console.error(error);
        setLoading(false);
      });

    return () => subscriber();
  }, []);

  const handleLogout = async () => {
    try {
      await auth().signOut();
      storage.delete(IS_LOGGED_IN_KEY);
      storage.delete(USER_ID_KEY);
      
      onLogout();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Data Mahasiswa</Text>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <FlatList
          data={students}
          ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 20}}>Belum ada data.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.nama || 'Tanpa Nama'}</Text>
              <Text style={styles.info}>NIM: {item.nim || '-'}</Text>
              <Text style={styles.info}>Jurusan: {item.jurusan || '-'}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  card: { backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 8, elevation: 3 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  info: { fontSize: 14, color: '#666' }
});

export default HomeScreen;