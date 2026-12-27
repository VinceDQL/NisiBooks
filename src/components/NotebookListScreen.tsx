import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, TextInput, Alert } from 'react-native';
import type { Notebook } from '../types';
import { listNotebooks, createNotebook } from '../storage';

interface Props {
  onOpenNotebook: (notebook: Notebook) => void;
}

export default function NotebookListScreen({ onOpenNotebook }: Props) {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);

  useEffect(() => {
    listNotebooks().then(setNotebooks);
  }, []);

  const handleCreate = () => {
    Alert.prompt('New notebook', 'Enter a title', async (title) => {
      if (!title?.trim()) return;
      const nb = await createNotebook(title.trim());
      setNotebooks(prev => [...prev, nb]);
    });
  };

  const renderItem = ({ item }: { item: Notebook }) => (
    <TouchableOpacity style={styles.card} onPress={() => onOpenNotebook(item)}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDate}>{new Date(item.updatedAt).toLocaleDateString()}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>NisiBooks</Text>
      <FlatList
        data={notebooks}
        keyExtractor={n => n.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No notebooks yet. Tap + to create one.</Text>}
        contentContainerStyle={styles.list}
      />
      <TouchableOpacity style={styles.fab} onPress={handleCreate}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#faf7f0' },
  header: { fontSize: 28, fontWeight: '700', color: '#3a3630', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 16 },
  list: { paddingHorizontal: 20, paddingBottom: 100 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 18, marginBottom: 12, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#3a3630' },
  cardDate: { fontSize: 12, color: '#8a8378', marginTop: 4 },
  empty: { color: '#8a8378', textAlign: 'center', marginTop: 60 },
  fab: { position: 'absolute', right: 24, bottom: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#b8860b', alignItems: 'center', justifyContent: 'center', elevation: 4 },
  fabText: { color: '#fff', fontSize: 28, marginTop: -2 },
});
