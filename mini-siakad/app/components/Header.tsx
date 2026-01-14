import { useContext } from "react";
import { Image, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { AppContext } from "../context/AppContext";
import tokens from "../design-system/tokens";
import { ThemeContext } from "../theme";

export default function Header(props: any) {
  const { dark, toggleTheme } = useContext(ThemeContext);
  const appCtx: any = useContext(AppContext as any)
  const tasksCount = appCtx?.tasksCount ?? 0
  const unreadMessages = appCtx?.unreadMessages ?? 0

  const title =
    props?.options?.title || props?.route?.name || "Mini SIAKAD";

  const canGoBack = props?.navigation?.canGoBack?.() ?? false;

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: dark ? '#071133' : tokens.colors.primary },
      ]}
    >
      <View style={styles.left}>
        {canGoBack ? (
          <Pressable onPress={() => props.navigation.goBack()} style={styles.back}>
            <Text style={styles.backText}>◀</Text>
          </Pressable>
        ) : null}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.right}>
        <Pressable onPress={toggleTheme} style={styles.toggle} accessibilityLabel="Toggle theme">
          <Text style={styles.toggleText}>{dark ? '🌙' : '☀️'}</Text>
        </Pressable>

        <Pressable onPress={() => props.navigation.navigate('notification')} style={styles.iconWrap} accessibilityLabel="Notifications">
          <Text style={{ fontSize: 18 }}>🔔</Text>
          {unreadMessages > 0 ? (
            <View style={styles.badge}><Text style={styles.badgeText}>{unreadMessages}</Text></View>
          ) : null}
        </Pressable>

        <Pressable onPress={() => props.navigation.navigate('profile')} style={styles.avatarWrap} accessibilityLabel="Profile">
          <Image source={appCtx?.profile?.foto ? { uri: appCtx.profile.foto } : require('../../assets/images/profile.jpeg')} style={styles.avatar} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 64,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 18 : 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 4,
  },
  left: { flexDirection: "row", alignItems: "center" },
  title: { color: "#fff", fontSize: 18, fontWeight: "700" },
  back: { marginRight: 10, padding: 6 },
  backText: { color: "#fff", fontSize: 18 },
  right: { flexDirection: "row", alignItems: "center" },
  toggle: { padding: 6 },
  toggleText: { fontSize: 18, color: '#fff' },
  iconWrap: { marginLeft: 8, padding: 6 },
  badge: { position: 'absolute', right: 2, top: 2, backgroundColor: tokens.colors.warning, borderRadius: 8, paddingHorizontal: 4, paddingVertical: 2 },
  badgeText: { fontSize: 10, fontWeight: '700', color: tokens.colors.surface },
  avatarWrap: { marginLeft: 8 },
  avatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
});
