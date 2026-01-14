import React, { useContext, useEffect, useState } from 'react'
import { FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { AppContext } from './context/AppContext'
import { ThemeContext } from './theme'

type Task = { id: string; title: string; done?: boolean }

export default function TaskScreen() {
  const { dark } = useContext(ThemeContext)
  const appCtx: any = useContext(AppContext as any)
  const ctxTasks: Task[] = appCtx?.tasks ?? []
  const ctxAddTask = appCtx?.addTask
  const ctxUpdateTask = appCtx?.updateTask
  const ctxDeleteTask = appCtx?.deleteTask

  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [modal, setModal] = useState(false)
  const [selected, setSelected] = useState<Task | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all')

  useEffect(() => {
    setTasks(ctxTasks)
  }, [JSON.stringify(ctxTasks)])

  const handleAddTask = async () => {
    if (!title) return alert('Judul tugas kosong')
    const newTask: Task = { id: Date.now().toString(), title }
    if (ctxAddTask) await ctxAddTask(newTask)
    setTitle('')
  }

  const toggleDone = async (task: Task) => {
    const updated = { ...task, done: !task.done }
    if (ctxUpdateTask) await ctxUpdateTask(updated)
  }

  const handleDeleteTask = async (id: string) => {
    if (ctxDeleteTask) await ctxDeleteTask(id)
  }

  const openEdit = (task: Task) => {
    setSelected(task)
    setTitle(task.title)
    setModal(true)
  }

  const handleUpdateTask = async () => {
    if (!selected) return
    const updated: Task = { ...selected, title }
    if (ctxUpdateTask) await ctxUpdateTask(updated)
    setModal(false)
    setSelected(null)
    setTitle('')
  }

  const visible = tasks.filter(t => filter === 'all' ? true : (filter === 'pending' ? !t.done : !!t.done))

  return (
    <View style={[styles.container, { backgroundColor: dark ? '#020617' : '#f8fafc', paddingTop: 80 }]}> 
      <Text style={[styles.title, { color: dark ? '#fff' : '#000' }]}>Manajemen Tugas</Text>

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <TouchableOpacity onPress={() => setFilter('all')} style={[styles.filterBtn, filter === 'all' && styles.filterActive]}><Text>Semua</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('pending')} style={[styles.filterBtn, filter === 'pending' && styles.filterActive]}><Text>Belum</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('done')} style={[styles.filterBtn, filter === 'done' && styles.filterActive]}><Text>Selesai</Text></TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TextInput placeholder="Nama tugas" value={title} onChangeText={setTitle} style={[styles.input, { backgroundColor: dark ? '#020617' : '#fff' }]} />
        <TouchableOpacity style={styles.add} onPress={handleAddTask}>
          <Text style={{ color: 'white' }}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: dark ? '#020617' : '#fff' }]}>
            <Text style={{ color: dark ? '#fff' : '#000', textDecorationLine: item.done ? 'line-through' : 'none' }}>{item.title}</Text>
            <View style={styles.action}>
              <Text style={styles.edit} onPress={() => openEdit(item)}>Edit</Text>
              <Text style={styles.delete} onPress={() => handleDeleteTask(item.id)}>Hapus</Text>
              <Text style={styles.done} onPress={() => toggleDone(item)}>{item.done ? 'Batal' : 'Selesai'}</Text>
            </View>
          </View>
        )}
      />

      <Modal visible={modal} transparent animationType="slide">
        <View style={styles.modalWrap}>
          <View style={[styles.modal, { backgroundColor: dark ? '#020617' : '#fff' }]}>
            <Text style={styles.modalTitle}>Edit Tugas</Text>
            <TextInput value={title} onChangeText={setTitle} style={styles.input} />
            <TouchableOpacity style={styles.save} onPress={handleUpdateTask}><Text style={{ color: 'white' }}>Simpan</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setModal(false)}><Text style={{ marginTop: 10 }}>Batal</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', marginBottom: 12 },
  input: { flex: 1, borderWidth: 1, padding: 8, borderRadius: 6 },
  add: { marginLeft: 8, backgroundColor: '#4f46e5', padding: 10, borderRadius: 6 },
  card: { padding: 14, borderRadius: 8, marginBottom: 10, elevation: 3 },
  action: { flexDirection: 'row', marginTop: 8, gap: 12 },
  edit: { color: '#2563eb' },
  delete: { color: '#dc2626' },
  done: { color: '#16a34a' },
  filterBtn: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: 'transparent', borderRadius: 8 },
  filterActive: { backgroundColor: '#e6eef8' },
  modalWrap: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  modal: { margin: 20, padding: 20, borderRadius: 10 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  save: { backgroundColor: '#4f46e5', padding: 10, borderRadius: 6, marginTop: 10, alignItems: 'center' },
})
  