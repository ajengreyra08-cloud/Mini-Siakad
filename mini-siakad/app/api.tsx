import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ThemeContext } from "./theme";
  
  type Post = {
    id: number;
    title: string;
    body: string;
  };
  
  export default function ApiScreen() {
    const { dark } = useContext(ThemeContext);
  
    const [data, setData] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!res.ok) throw new Error("Gagal mengambil data");
        const json = await res.json();
        setData(json.slice(0, 10)); // biar rapi
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  
    if (loading) {
      return (
        <View
          style={[
            styles.center,
            { backgroundColor: dark ? "#020617" : "#f8fafc" },
          ]}
        >
          <ActivityIndicator size="large" color="#4f46e5" />
          <Text style={{ marginTop: 10 }}>
            Mengambil data API...
          </Text>
        </View>
      );
    }
  
    if (error) {
      return (
        <View
          style={[
            styles.center,
            { backgroundColor: dark ? "#020617" : "#f8fafc" },
          ]}
        >
          <Text style={{ color: "red" }}>{error}</Text>
        </View>
      );
    }
  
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
          Data API (Dummy Backend)
        </Text>
  
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: dark
                    ? "#020617"
                    : "#ffffff",
                },
              ]}
            >
              <Text
                style={[
                  styles.cardTitle,
                  { color: dark ? "#fff" : "#000" },
                ]}
              >
                {item.title}
              </Text>
              <Text
                style={{ color: dark ? "#cbd5f5" : "#334155" }}
              >
                {item.body}
              </Text>
            </View>
          )}
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    title: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 12,
    },
    card: {
      padding: 14,
      borderRadius: 10,
      marginBottom: 12,
      elevation: 3,
    },
    cardTitle: {
      fontWeight: "bold",
      marginBottom: 6,
    },
  });
  