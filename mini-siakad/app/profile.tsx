import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useContext, useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { AppContext } from './context/AppContext';
import { ThemeContext } from "./theme";
  
  export default function Profile() {
    const { dark } = useContext(ThemeContext);
  
    const appCtx: any = useContext(AppContext as any)
    const profile = appCtx?.profile
    const setProfile = appCtx?.setProfile

    const [nama, setNama] = useState(profile?.nama ?? "");
    const [nim, setNim] = useState(profile?.nim ?? "");
    const [prodi, setProdi] = useState(profile?.prodi ?? "");
    const [alamat, setAlamat] = useState(profile?.alamat ?? "");
    const [foto, setFoto] = useState<string | null>(profile?.foto ?? null);
    const [edit, setEdit] = useState(false);
  
    useEffect(() => {
      loadProfile();
    }, []);
  
    const loadProfile = async () => {
      try {
        // prefer context profile if available
        if (profile) {
          setNama(profile.nama ?? "");
          setNim(profile.nim ?? "");
          setProdi(profile.prodi ?? "");
          setAlamat(profile.alamat ?? "");
          setFoto(profile.foto ?? null);
          return;
        }

        const res = await AsyncStorage.getItem("mahasiswa");
        if (res) {
          const data = JSON.parse(res || '{}');
          setNama(data.nama ?? "");
          setNim(data.nim ?? "");
          setProdi(data.prodi ?? "");
          setAlamat(data.alamat ?? "");
          setFoto(data.foto ?? null);
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[profile] loadProfile error', e);
      }
    };
  
    const saveProfile = async () => {
      const data = { nama, nim, prodi, alamat, foto };
      // update context and persist
      try {
        if (setProfile) {
          await setProfile(data)
        } else {
          await AsyncStorage.setItem("mahasiswa", JSON.stringify(data));
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[profile] saveProfile error', e);
      }

      setEdit(false);
      alert("Profil berhasil disimpan");
    };
  
    const pickImage = async () => {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        alert("Izin galeri ditolak");
        return;
      }
  
      try {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 1,
        });

        // support both `canceled` and legacy `cancelled` flags
        const cancelled = (result as any).canceled ?? (result as any).cancelled ?? false
        const assets = (result as any).assets ?? (result as any).selected ?? null

        if (!cancelled && assets && assets.length > 0) {
          const uri = assets[0].uri
          setFoto(uri);
          // update context immediately
          if (setProfile) {
            await setProfile({ ...(profile ?? {}), foto: uri })
          }
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[profile] pickImage error', e);
      }
    };
  
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: dark ? "#020617" : "#f8fafc", paddingTop: 80 },
        ]}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: dark ? "#020617" : "#ffffff" },
          ]}
        >
          {/* FOTO */}
          <TouchableOpacity onPress={edit ? pickImage : undefined}>
            <Image
              source={
                foto
                  ? { uri: foto }
                  : require("../assets/images/profile.jpeg")
              }
              style={styles.avatar}
            />
          </TouchableOpacity>
  
          {/* MODE EDIT */}
          {edit ? (
            <View>
              <Input label="Nama" value={nama} onChange={setNama} />
              <Input label="NIM" value={nim} onChange={setNim} />
              <Input label="Prodi" value={prodi} onChange={setProdi} />
              <Input
                label="Alamat"
                value={alamat}
                onChange={setAlamat}
              />
  
              <TouchableOpacity
                style={styles.save}
                onPress={saveProfile}
              >
                <Text style={{ color: "white" }}>Simpan</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text
                style={[
                  styles.text,
                  { color: dark ? "#fff" : "#000" },
                ]}
              >
                Nama: {nama}
              </Text>
              <Text
                style={[
                  styles.text,
                  { color: dark ? "#fff" : "#000" },
                ]}
              >
                NIM: {nim}
              </Text>
              <Text
                style={[
                  styles.text,
                  { color: dark ? "#fff" : "#000" },
                ]}
              >
                Prodi: {prodi}
              </Text>
              <Text
                style={[
                  styles.text,
                  { color: dark ? "#fff" : "#000" },
                ]}
              >
                Alamat: {alamat}
              </Text>
  
              <TouchableOpacity
                style={styles.edit}
                onPress={() => setEdit(true)}
              >
                <Text>Edit Profil</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  }
  
  function Input({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
  }) {
    return (
      <View style={{ marginBottom: 10 }}>
        <Text style={{ marginBottom: 4 }}>{label}</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          style={styles.input}
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    card: {
      width: "100%",
      borderRadius: 12,
      padding: 20,
      elevation: 4,
    },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
      alignSelf: "center",
      marginBottom: 16,
    },
    text: {
      fontSize: 15,
      marginBottom: 6,
    },
    edit: {
      marginTop: 16,
      padding: 10,
      backgroundColor: "#e5e7eb",
      alignItems: "center",
      borderRadius: 6,
    },
    save: {
      marginTop: 16,
      padding: 12,
      backgroundColor: "#4f46e5",
      alignItems: "center",
      borderRadius: 6,
    },
    input: {
      borderWidth: 1,
      padding: 8,
      borderRadius: 6,
    },
  });
  