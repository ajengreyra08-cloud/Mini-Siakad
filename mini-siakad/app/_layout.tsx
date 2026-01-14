import { Tabs, usePathname, useRouter } from "expo-router";
import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Header from "./components/Header";
import { AppProvider } from './context/AppContext';
import tokens from "./design-system/tokens";
import { ThemeProvider } from "./theme";

export default function Layout() {
  return (
    <ThemeProvider>
      <AppProvider>
      {/* Web-only top navbar */}
      <TopNav />

      <Tabs
        screenOptions={{
          header: (props) => <Header {...props} />,
          tabBarActiveTintColor: tokens.colors.primary,
          tabBarInactiveTintColor: tokens.colors.neutral400,
          // hide bottom tab bar because we show a top navigation across platforms
          tabBarStyle: { display: 'none' },
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Text accessibilityLabel="Home" style={{ fontSize: 18, color }}>🏠</Text>,
          }}
        />

        <Tabs.Screen
          name="task"
          options={{
            title: 'Tugas',
            tabBarIcon: ({ color }) => <Text accessibilityLabel="Tugas" style={{ fontSize: 18, color }}>📝</Text>,
          }}
        />

        <Tabs.Screen
          name="khs"
          options={{
            title: 'KHS',
            tabBarIcon: ({ color }) => <Text accessibilityLabel="KHS" style={{ fontSize: 18, color }}>📄</Text>,
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profil',
            tabBarIcon: ({ color }) => <Text accessibilityLabel="Profil" style={{ fontSize: 18, color }}>👤</Text>,
          }}
        />

        <Tabs.Screen
          name="notification"
          options={{
            title: 'Notifikasi',
            tabBarIcon: ({ color }) => <Text accessibilityLabel="Notifikasi" style={{ fontSize: 18, color }}>🔔</Text>,
          }}
        />
      </Tabs>
      </AppProvider>
    </ThemeProvider>
  );
}

function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const compact = width < 700;
  const [open, setOpen] = React.useState(false);

  const NavItem: React.FC<{ href: string; label: string }> = ({ href, label }) => {
    const isActive = pathname === href || pathname.startsWith(href + '/')
    const [hover, setHover] = React.useState(false)
    return (
      <Pressable
        onPress={() => {
          setOpen(false)
          router.push(href as any)
        }}
        onHoverIn={() => setHover(true)}
        onHoverOut={() => setHover(false)}
        style={[
          styles.navItemBase,
          isActive && styles.navItemActive,
          hover && styles.navItemHover,
        ]}
      >
        <Text style={[styles.navItemText, isActive && styles.navItemTextActive]}>{label}</Text>
      </Pressable>
    )
  }

  return (
    <View style={styles.webNav}>
      <View style={styles.webNavInner}>
        {compact ? (
          <Pressable onPress={() => setOpen((s) => !s)} style={styles.hamburger}>
            <Text style={{ fontSize: 20 }}>{open ? '✕' : '☰'}</Text>
          </Pressable>
        ) : (
          <Text style={styles.logo}>Mini‑Siakad</Text>
        )}

        {!compact && (
          <View style={[styles.navList, compact && { gap: 8 }]}> 
            <NavItem href="/" label="Home" />
            <NavItem href="/task" label="Tugas" />
            <NavItem href="/khs" label="KHS" />
            <NavItem href="/notification" label="Notifikasi" />
            <NavItem href="/profile" label="Profil" />
          </View>
        )}
      </View>
      {compact && open && (
        <View style={styles.menuOverlay}>
          <NavItem href="/" label="Home" />
          <NavItem href="/task" label="Tugas" />
          <NavItem href="/khs" label="KHS" />
          <NavItem href="/notification" label="Notifikasi" />
          <NavItem href="/profile" label="Profil" />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  webNav: {
    backgroundColor: tokens.colors.surface,
    borderBottomColor: tokens.colors.neutral400,
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  webNavInner: {
    maxWidth: 1100,
    marginHorizontal: 'auto',
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  logo: {
    fontWeight: '700',
    color: tokens.colors.neutral900,
    fontSize: 18,
    marginRight: 20,
  },
  navList: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  navItemBase: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: tokens.radii.md,
    backgroundColor: 'transparent',
  },
  navItemHover: { backgroundColor: 'rgba(11,95,255,0.06)' },
  navItemActive: { backgroundColor: tokens.colors.primary },
  navItemText: { color: tokens.colors.primary, fontWeight: '600', fontSize: 15 },
  navItemTextActive: { color: '#fff' },
  hamburger: { paddingHorizontal: 12, paddingVertical: 6 },
  menuOverlay: {
    position: 'absolute',
    top: 62,
    right: 12,
    left: 12,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.md,
    padding: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    zIndex: 999,
  },
})
