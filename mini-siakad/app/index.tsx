import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { AppContext } from './context/AppContext';
import CustomButton from "./design-system/components/Button";
import Card from "./design-system/components/Card";
import CustomText from "./design-system/components/Text";
import tokens from "./design-system/tokens";
import { ThemeContext } from "./theme";
  
  export default function Home() {
    const { dark } = useContext(ThemeContext);
    const router = useRouter();
  const [mahasiswa, setMahasiswa] = useState<any | null>(null);
  const appCtx: any = useContext(AppContext as any)
  const tasksCount = appCtx?.tasksCount ?? 0

  useEffect(() => {
    AsyncStorage.getItem("isLogin").then((res) => {
      // If there is no `isLogin` key, assume first launch and set demo login
      if (res === null) {
        AsyncStorage.setItem("isLogin", "true");
        AsyncStorage.setItem(
          "mahasiswa",
          JSON.stringify({
            nama: "Ajeng Reyra Prameswari",
            nim: "232505011",
            prodi: "Sistem Informasi",
            alamat: "Bandung",
          })
        );
        return;
      }

      // If explicitly not logged in, redirect to login
      if (res !== "true") router.replace("/login");
    });
  }, []);

    useEffect(() => {
      AsyncStorage.getItem("mahasiswa").then((res) => {
        if (res) setMahasiswa(JSON.parse(res));
      });
    }, []);

    const logout = async () => {
      await AsyncStorage.removeItem("isLogin");
      router.replace("/login");
    };
  
    return (
      <View style={[styles.container, { backgroundColor: dark ? '#071023' : tokens.colors.background, paddingTop: 80 }]}> 
        <View style={styles.headerRow}>
          <CustomButton title="Logout" variant="ghost" onPress={logout} />
        </View>

        {/* Welcome Card */}
        <View style={{ paddingHorizontal: tokens.spacing.lg }}>
          <Card style={{ marginBottom: tokens.spacing.lg }}>
            <CustomText variant="h2">Selamat datang, {mahasiswa?.nama ?? 'Mahasiswa'}</CustomText>
            <CustomText style={{ color: tokens.colors.neutral400, marginTop: 6 }}>NIM: {mahasiswa?.nim ?? '-'}</CustomText>
            <View style={{ flexDirection: 'row', marginTop: 12 }}>
              <CustomButton title="Profil" onPress={() => router.push('/profile')} style={{ marginRight: 10 }} />
              <CustomButton title={`Tugas (${tasksCount})`} onPress={() => router.push('/task')} style={{ backgroundColor: '#6d28d9' }} />
            </View>
          </Card>

          {/* Snapshot Row */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Card style={{ flex: 1 }}>
              <CustomText variant="caption">IPK</CustomText>
              <CustomText variant="h2" style={{ marginTop: 8 }}>{'4.00'}</CustomText>
            </Card>
            <Card style={{ flex: 1 }}>
              <CustomText variant="caption">Jadwal Hari Ini</CustomText>
              <CustomText style={{ marginTop: 8 }}>{'2 Mata Kuliah'}</CustomText>
            </Card>
          </View>
        </View>

        {/* Menu - use FlatList for consistency */}
        <View style={{ marginTop: tokens.spacing.lg, paddingHorizontal: tokens.spacing.lg, flex: 1 }}>
          <FlatList
            data={[
              { key: 'profile', title: 'Profile', route: '/profile' },
              { key: 'task', title: 'Task', route: '/task' },
              { key: 'api', title: 'API', route: '/api' },
              { key: 'notification', title: 'Notifikasi', route: '/notification' },
              { key: 'khs', title: 'KHS', route: '/khs' },
            ]}
            keyExtractor={(it) => it.key}
            renderItem={({ item }) => (
              <Pressable onPress={() => router.push(item.route as any)} style={({ pressed }) => [{ marginBottom: tokens.spacing.md, opacity: pressed ? 0.9 : 1 }]}>
                <Card>
                  <CustomText style={{ fontWeight: '600' }}>{item.title}</CustomText>
                </Card>
              </Pressable>
            )}
          />
        </View>
      </View>
    )
  }
  
  // MenuItem removed in favor of FlatList card items
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    headerTitle: {
      color: "white",
      fontSize: 18,
      fontWeight: "bold",
    },
    logout: {
      color: "#fca5a5",
    },
    welcome: {
      margin: 16,
      padding: 16,
      borderRadius: 10,
      elevation: 3,
    },
    welcomeTitle: {
      fontSize: 16,
      fontWeight: "700",
    },
    welcomeBtn: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      backgroundColor: "#4f46e5",
      borderRadius: 8,
    },
    menu: {
      padding: 16,
      gap: 12,
    },
    card: {
      padding: 18,
      borderRadius: 10,
      elevation: 3,
    },
    headerRow: { paddingHorizontal: 16, marginBottom: 8, alignItems: 'flex-end' },
  });
  