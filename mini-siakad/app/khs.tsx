import { get, onValue, ref } from 'firebase/database';
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { rtdb } from './firebase'; // Pastikan path ini benar
import { ThemeContext } from './theme'; // Pastikan path ini benar

// --- TYPES ---
type Matkul = {
  id: string;
  nama_mk?: string;
  nilai_huruf?: string;
  sks?: number;
}

type Semester = {
  id: string;
  label_semester?: string;
  ip_semester?: number;
  sks_diambil?: number;
  daftar_matkul: Matkul[];
}

// --- HELPER FUNCTION FOR COLORS ---
const getGradeColor = (grade: string = '-') => {
  const g = grade.toUpperCase();
  if (g.includes('A')) return '#10b981'; // Green / Emerald
  if (g.includes('B')) return '#3b82f6'; // Blue
  if (g.includes('C')) return '#f59e0b'; // Amber/Yellow
  if (g.includes('D')) return '#ef4444'; // Red
  return '#94a3b8'; // Grey for others
};

export default function KhsScreen() {
  const { dark } = useContext(ThemeContext);
  const [data, setData] = useState<Semester[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // --- LOGIC (TIDAK BERUBAH) ---
  useEffect(() => {
    const nodeRef = ref(rtdb, 'transkrip_nilai')
    const unsubscribe = onValue(nodeRef, (snapshot) => {
      try {
        const val = snapshot.val()
        // console.log('[khs] snapshot', val)
        const list: Semester[] = []
        if (val) {
          Object.keys(val).forEach((semKey) => {
            const sem = val[semKey]
            const daftar: Matkul[] = []
            if (sem?.daftar_matkul) {
              Object.keys(sem.daftar_matkul).forEach((mkKey) => {
                const mk = sem.daftar_matkul[mkKey]
                daftar.push({ id: mkKey, nama_mk: mk.nama_mk, nilai_huruf: mk.nilai_huruf, sks: mk.sks })
              })
            }
            list.push({
              id: semKey,
              label_semester: sem?.label_semester,
              ip_semester: sem?.ip_semester,
              sks_diambil: sem?.sks_diambil,
              daftar_matkul: daftar,
            })
          })
          setError(null)
        } else {
          setError('Data transkrip belum tersedia.')
        }
        setData(list)
      } catch (e: any) {
        console.error('[khs] parse error', e)
        setError(String(e?.message ?? e))
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [])

  const refreshData = async () => {
    try {
      setLoading(true)
      const snapshot = await get(ref(rtdb, 'transkrip_nilai'))
      const val = snapshot.val()
      const list: Semester[] = []
      if (val) {
        Object.keys(val).forEach((semKey) => {
          const sem = val[semKey]
          const daftar: Matkul[] = []
          if (sem?.daftar_matkul) {
            Object.keys(sem.daftar_matkul).forEach((mkKey) => {
              const mk = sem.daftar_matkul[mkKey]
              daftar.push({ id: mkKey, nama_mk: mk.nama_mk, nilai_huruf: mk.nilai_huruf, sks: mk.sks })
            })
          }
          list.push({
            id: semKey,
            label_semester: sem?.label_semester,
            ip_semester: sem?.ip_semester,
            sks_diambil: sem?.sks_diambil,
            daftar_matkul: daftar,
          })
        })
      }
      setData(list)
    } catch (e: any) {
      console.error('[khs] refresh error', e)
      setError(String(e?.message ?? e))
    } finally {
      setLoading(false)
    }
  }

  // --- UI COLORS ---
  const bgMain = dark ? "#0f172a" : "#f1f5f9"; // Slate 900 vs Slate 100
  const cardBg = dark ? "#1e293b" : "#ffffff"; // Slate 800 vs White
  const textMain = dark ? "#f8fafc" : "#1e293b";
  const textSub = dark ? "#94a3b8" : "#64748b";
  const borderColor = dark ? "#334155" : "#e2e8f0";

  // --- RENDER ---
  return (
    <View style={[styles.container, { backgroundColor: bgMain }]}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Text style={[styles.title, { color: textMain }]}>Riwayat Studi</Text>
        <Text style={[styles.subtitle, { color: textSub }]}>Transkrip Nilai Akademik</Text>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text style={{ color: textSub, marginTop: 12 }}>Memuat data...</Text>
        </View>
      ) : error || data.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={[styles.emptyText, { color: textSub }]}>
            {error ? error : "Belum ada data KHS yang ditemukan."}
          </Text>
          <TouchableOpacity 
            style={styles.refreshBtn} 
            onPress={refreshData}
            activeOpacity={0.7}
          >
            <Text style={styles.refreshText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderColor }]}>
              
              {/* Card Header: Semester & Summary */}
              <View style={[styles.cardHeader, { borderBottomColor: borderColor }]}>
                <View>
                  <Text style={[styles.semesterLabel, { color: textMain }]}>
                    {item.label_semester ?? "Semester"}
                  </Text>
                  <Text style={{ color: textSub, fontSize: 12 }}>Reguler</Text>
                </View>
                
                {/* Info Chips (IP & SKS) */}
                <View style={styles.statsRow}>
                  <View style={[styles.chip, { backgroundColor: dark ? '#0f172a' : '#eff6ff' }]}>
                    <Text style={[styles.chipLabel, { color: textSub }]}>IPS</Text>
                    <Text style={[styles.chipValue, { color: '#3b82f6' }]}>{item.ip_semester ?? '0.00'}</Text>
                  </View>
                  <View style={[styles.chip, { backgroundColor: dark ? '#0f172a' : '#f0fdf4', marginLeft: 8 }]}>
                    <Text style={[styles.chipLabel, { color: textSub }]}>SKS</Text>
                    <Text style={[styles.chipValue, { color: '#10b981' }]}>{item.sks_diambil ?? '0'}</Text>
                  </View>
                </View>
              </View>

              {/* Matkul List */}
              <View style={styles.cardBody}>
                {item.daftar_matkul.map((mk, index) => {
                   const isLast = index === item.daftar_matkul.length - 1;
                   return (
                    <View 
                      key={mk.id} 
                      style={[
                        styles.matkulRow, 
                        !isLast && { borderBottomWidth: 1, borderBottomColor: dark ? '#334155' : '#f1f5f9' }
                      ]}
                    >
                      {/* Left: Name & SKS */}
                      <View style={{ flex: 1, paddingRight: 10 }}>
                        <Text style={[styles.matkulName, { color: textMain }]} numberOfLines={2}>
                          {mk.nama_mk ?? "Mata Kuliah"}
                        </Text>
                        <Text style={[styles.sksText, { color: textSub }]}>{mk.sks} SKS</Text>
                      </View>

                      {/* Right: Grade Badge */}
                      <View style={[styles.gradeBadge, { backgroundColor: getGradeColor(mk.nilai_huruf) }]}>
                        <Text style={styles.gradeText}>{mk.nilai_huruf ?? '-'}</Text>
                      </View>
                    </View>
                   );
                })}
              </View>

            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60, // Sesuai notch area
  },
  headerContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800", // Extra Bold
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
  },
  
  // --- CARD STYLES ---
  card: {
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    // Modern Soft Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  semesterLabel: {
    fontSize: 18,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  chipLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginRight: 4,
    textTransform: 'uppercase',
  },
  chipValue: {
    fontSize: 14,
    fontWeight: '800',
  },

  // --- MATKUL LIST STYLES ---
  cardBody: {
    padding: 16,
    paddingTop: 8,
  },
  matkulRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  matkulName: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 4,
    lineHeight: 20,
  },
  sksText: {
    fontSize: 12,
  },
  gradeBadge: {
    width: 36,
    height: 36,
    borderRadius: 18, // Circle
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // --- UTILS ---
  emptyText: {
    marginBottom: 16,
    textAlign: 'center',
  },
  refreshBtn: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  refreshText: {
    color: '#fff',
    fontWeight: '600',
  },
});