import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from 'expo-notifications';
import { useRouter } from "expo-router";
import { useState } from "react";
import { Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
  
  const dummyUser = {
    nim: "232505011",
    password: "232505011",
  };
  
  export default function Login() {
    const [nim, setNim] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
  
    const login = async () => {
      if (
        nim === dummyUser.nim &&
        password === dummyUser.password
      ) {
        await AsyncStorage.setItem("isLogin", "true");
  
        // data mahasiswa default
        await AsyncStorage.setItem(
          "mahasiswa",
          JSON.stringify({
            nama: "Ajeng Reyra Prameswari",
            nim,
            prodi: "Sistem Informasi",
            alamat: "Bandung",
          })
        );
  
        router.replace("/");

        // show notification on login
        ;(async () => {
          try {
            const message = 'Selamat datang, data mahasiswa tersimpan.'
            if (Platform.OS === 'web' && typeof globalThis !== 'undefined' && 'Notification' in globalThis) {
              if (Notification.permission === 'granted') {
                // eslint-disable-next-line no-new
                new Notification('Login Berhasil', { body: message })
              } else if (Notification.permission === 'default') {
                const res = await Notification.requestPermission()
                if (res === 'granted') {
                  // eslint-disable-next-line no-new
                  new Notification('Login Berhasil', { body: message })
                }
              }
            } else {
              await Notifications.scheduleNotificationAsync({
                content: { title: 'Login Berhasil', body: message },
                trigger: null,
              })
            }
          } catch (e) {
            // eslint-disable-next-line no-console
            console.error('[login] notify error', e)
          }
        })()
      } else {
        alert("NIM atau Password salah");
      }
    };
  
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 20,
        }}
      >
        <Text style={{ fontSize: 22, marginBottom: 20 }}>
          Login Mini SIAKAD
        </Text>
  
        <TextInput
          placeholder="NIM"
          value={nim}
          onChangeText={setNim}
          style={{
            borderWidth: 1,
            padding: 10,
            marginBottom: 10,
          }}
        />
  
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{
            borderWidth: 1,
            padding: 10,
            marginBottom: 20,
          }}
        />
  
        <TouchableOpacity
          onPress={login}
          style={{
            backgroundColor: "#4f46e5",
            padding: 12,
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  