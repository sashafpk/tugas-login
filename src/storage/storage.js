import { MMKV } from 'react-native-mmkv';

let storageInstance;

try {
    storageInstance = new MMKV();
    console.log("MMKV Berhasil Dimuat!");
} catch (e) {
    console.log("gagal load MMKV", e);
    
    storageInstance = {
        set: (key, value) => { console.log('Dummy Set:', key) },
        getBoolean: (key) => false, 
        getString: (key) => null,
        delete: (key) => { console.log('Dummy Delete:', key) },
    };
}

export const storage = storageInstance;

export const USER_ID_KEY = 'user.uid';
export const IS_LOGGED_IN_KEY = 'user.isLoggedIn';