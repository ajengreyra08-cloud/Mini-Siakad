import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { useContext, useEffect } from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { AppContext } from './context/AppContext';
import { ThemeContext } from "./theme";
  
  export default function NotificationScreen() {
    const { dark } = useContext(ThemeContext);
    const { addMessage, setAcademicInfo } = useContext(AppContext as any)
  
    useEffect(() => {
      requestPermission();
    }, []);
  
    const requestPermission = async () => {
      await Notifications.requestPermissionsAsync();
    };
  
    // NOTIF 1: JUMLAH TUGAS
    const notifyTask = async () => {
      const res = await AsyncStorage.getItem("tasks");
      const tasks = res ? JSON.parse(res) : [];

      // schedule native notification
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Tugas Mahasiswa",
          body: `Kamu memiliki ${tasks.length} tugas yang tersimpan`,
        },
        trigger: null,
      });

      // also ensure app context is up to date (in case tasks changed elsewhere)
      if (AppContext) {
        // nothing explicit to call here; AppContext persists tasks automatically
      }
    };
  
    // NOTIF 2: PESAN DUMMY
    const notifyMessage = async () => {
      const message = { id: Date.now().toString(), title: 'Pesan dari Admin', read: false }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Pesan Baru",
          body: "Ada pesan baru dari Admin Akademik",
        },
        trigger: null,
      });

      // add message to app context so header badge updates
      if (addMessage) await addMessage(message)
    };
  
    // NOTIF 3: INFO AKADEMIK
    const notifyAkademik = async () => {
      const info = { id: Date.now().toString(), title: 'Pengisian KRS dibuka minggu depan' }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Info Akademik",
          body: "Pengisian KRS dibuka minggu depan",
        },
        trigger: null,
      });

      if (setAcademicInfo) await setAcademicInfo(info)
    };
  
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: dark ? "#020617" : "#f8fafc", paddingTop: 80 },
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: dark ? "#fff" : "#000" },
          ]}
        >
          Local Notification
        </Text>
  
        <TouchableOpacity
          style={styles.button}
          onPress={notifyTask}
        >
          <Text style={styles.btnText}>
            🔔 Cek Jumlah Tugas
          </Text>
        </TouchableOpacity>
  
        <TouchableOpacity
          style={styles.button}
          onPress={notifyMessage}
        >
          <Text style={styles.btnText}>
            📩 Pesan Baru
          </Text>
        </TouchableOpacity>
  
        <TouchableOpacity
          style={styles.button}
          onPress={notifyAkademik}
        >
          <Text style={styles.btnText}>
            🎓 Info Akademik
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
    title: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 20,
    },
    button: {
      padding: 14,
      backgroundColor: "#4f46e5",
      borderRadius: 8,
      marginBottom: 12,
    },
    btnText: {
      color: "white",
      textAlign: "center",
      fontSize: 15,
    },
  });
  