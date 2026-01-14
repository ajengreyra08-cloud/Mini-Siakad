import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import React, { createContext, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { registerForPushToken } from '../fcm';

type Task = { id: string; title: string; done?: boolean }
type Message = { id: string; title: string; read?: boolean }
type Profile = { nama?: string; nim?: string; prodi?: string; alamat?: string; foto?: string | null }

type AppState = {
  tasks: Task[]
  messages: Message[]
  academicInfo: any
  profile: Profile | null
  tasksCount: number
  unreadMessages: number
  loadAll: () => Promise<void>
  addTask: (t: Task) => Promise<void>
  updateTask: (t: Task) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  addMessage: (m: Message) => Promise<void>
  markAllMessagesRead: () => Promise<void>
  setAcademicInfo: (info: any) => Promise<void>
  setProfile: (p: Profile) => Promise<void>
}

const defaultState: AppState = {
  tasks: [],
  messages: [],
  academicInfo: null,
  profile: null,
  tasksCount: 0,
  unreadMessages: 0,
  loadAll: async () => {},
  addTask: async () => {},
  updateTask: async () => {},
  deleteTask: async () => {},
  addMessage: async () => {},
  markAllMessagesRead: async () => {},
  setProfile: async () => {},
  setAcademicInfo: async () => {},
}

export const AppContext = createContext<AppState>(defaultState)

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [academicInfo, setAcademicInfoState] = useState<any>(null)
  const [profile, setProfileState] = useState<Profile | null>(null)
  const lastPendingRef = useRef<number>(0)

  // ensure notification channel on Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      }).catch(() => {})
    }
  }, [])

  const loadAll = async () => {
    const t = await AsyncStorage.getItem('tasks')
    const msgs = await AsyncStorage.getItem('messages')
    const acad = await AsyncStorage.getItem('academicInfo')
    const prof = await AsyncStorage.getItem('mahasiswa')

    setTasks(t ? JSON.parse(t) : [])
    setMessages(msgs ? JSON.parse(msgs) : [])
    setAcademicInfoState(acad ? JSON.parse(acad) : null)
    setProfileState(prof ? JSON.parse(prof) : null)
  }

  useEffect(() => {
    ;(async () => {
      await loadAll()
      try {
        const pending = (JSON.parse(await AsyncStorage.getItem('tasks') || '[]') as Task[]).filter(t => !t.done).length
        // debug
        // eslint-disable-next-line no-console
        console.log('[AppContext] initial pending tasks:', pending, 'Platform:', Platform.OS)

        if (pending > 0) {
          if (Platform.OS === 'web' && typeof globalThis !== 'undefined' && 'Notification' in globalThis) {
            try {
              // eslint-disable-next-line no-console
              console.log('[AppContext] browser Notification.permission =', Notification.permission)
              if (Notification.permission === 'granted') {
                // show immediately
                // eslint-disable-next-line no-new
                new Notification('Tugas belum selesai', { body: `Anda memiliki ${pending} tugas belum dikerjakan.` })
                // eslint-disable-next-line no-console
                console.log('[AppContext] showed browser notification')
              } else if (Notification.permission === 'default') {
                // request permission and show if granted
                const result = await Notification.requestPermission()
                // eslint-disable-next-line no-console
                console.log('[AppContext] Notification.requestPermission =>', result)
                if (result === 'granted') {
                  // eslint-disable-next-line no-new
                  new Notification('Tugas belum selesai', { body: `Anda memiliki ${pending} tugas belum dikerjakan.` })
                }
              } else {
                // denied
                // eslint-disable-next-line no-console
                console.log('[AppContext] browser notification permission denied')
              }
            } catch (err) {
              // eslint-disable-next-line no-console
              console.error('[AppContext] browser notification error', err)
            }
          } else {
            // native path: try to register for expo push token and send push
            try {
              const token = await registerForPushToken()
              // eslint-disable-next-line no-console
              console.log('[AppContext] expo push token', token)
              if (token) {
                // send a push via Expo push service to this device token
                try {
                  await fetch('https://exp.host/--/api/v2/push/send', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      to: token,
                      title: 'Tugas belum selesai',
                      body: `Anda memiliki ${pending} tugas belum dikerjakan.`,
                      priority: 'high',
                    }),
                  })
                } catch (e) {
                  // eslint-disable-next-line no-console
                  console.error('[AppContext] push send error', e)
                }
              }
            } catch (e) {
              // eslint-disable-next-line no-console
              console.error('[AppContext] registerForPushToken error', e)
            }
          }
        }
      } catch (e) {
        // ignore
      }
    })()
  }, [])

  useEffect(() => {
    AsyncStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    AsyncStorage.setItem('messages', JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    AsyncStorage.setItem('academicInfo', JSON.stringify(academicInfo))
  }, [academicInfo])

  useEffect(() => {
    AsyncStorage.setItem('mahasiswa', JSON.stringify(profile))
  }, [profile])

  // send a local notification when pending tasks count changes
  useEffect(() => {
    const pending = tasks.filter(t => !t.done).length
    const last = lastPendingRef.current
    if (pending > 0 && pending !== last) {
      ;(async () => {
        try {
          if (Platform.OS === 'web' && typeof window !== 'undefined') {
            // Web fallback: use the browser Notification API
            try {
              if (Notification.permission !== 'granted') {
                await Notification.requestPermission()
              }
              if (Notification.permission === 'granted') {
                new Notification('Tugas belum selesai', { body: `Anda memiliki ${pending} tugas belum dikerjakan.` })
              }
            } catch (err) {
              // ignore
            }
          } else {
            const { status } = await Notifications.getPermissionsAsync()
            if (status !== 'granted') {
              const p = await Notifications.requestPermissionsAsync()
              if (p.status !== 'granted') return
            }
            await Notifications.scheduleNotificationAsync({
              content: {
                title: 'Tugas belum selesai',
                body: `Anda memiliki ${pending} tugas belum dikerjakan.`,
              },
              trigger: null,
            })
          }
        } catch (e) {
          // ignore
        }
      })()
    }
    lastPendingRef.current = pending
  }, [tasks])

  const addTask = async (t: Task) => {
    const toAdd = { ...t, done: t.done ?? false }
    setTasks(prev => [...prev, toAdd])
  }

  const updateTask = async (t: Task) => {
    setTasks(prev => prev.map(p => (p.id === t.id ? { ...p, ...t } : p)))
  }

  const deleteTask = async (id: string) => {
    setTasks(prev => prev.filter(p => p.id !== id))
  }

  const addMessage = async (m: Message) => {
    setMessages(prev => [m, ...prev])
  }

  const markAllMessagesRead = async () => {
    setMessages(prev => prev.map(m => ({ ...m, read: true })))
  }

  const setAcademicInfo = async (info: any) => {
    setAcademicInfoState(info)
  }

  const setProfile = async (p: Profile) => {
    setProfileState(p)
  }

  return (
    <AppContext.Provider
      value={{
        tasks,
        messages,
        academicInfo,
        profile,
        tasksCount: tasks.length,
        unreadMessages: messages.filter(m => !m.read).length,
        loadAll,
        addTask,
        updateTask,
        deleteTask,
        addMessage,
        markAllMessagesRead,
        setAcademicInfo,
        setProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export default AppProvider
