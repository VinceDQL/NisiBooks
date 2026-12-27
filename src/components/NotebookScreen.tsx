import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, BackHandler } from 'react-native';
import InkPage from './InkPage';
import type { InkPageHandle } from './InkPage';
import Toolbar from './Toolbar';
import type { Notebook, ToolId } from '../types';

interface Props {
  notebook: Notebook;
  onClose: () => void;
}

export default function NotebookScreen({ notebook, onClose }: Props) {
  const [tool, setTool] = useState<ToolId>('pen');
  const [color, setColor] = useState('#1a1a1a');
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [recentTools, setRecentTools] = useState<string[]>([]);
  const inkRef = useRef<InkPageHandle>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      closingRef.current = true;
      inkRef.current?.save().finally(onClose);
      return true;
    });
    return () => sub.remove();
  }, [onClose]);

  useEffect(() => {
    return () => {
      inkRef.current?.save().catch(() => {});
    };
  }, []);

  const handleToolChange = useCallback((t: ToolId) => {
    setTool(t);
    setRecentTools(prev => [t, ...prev.filter(x => x !== t)].slice(0, 5));
  }, []);

  return (
    <View style={styles.screen}>
      <View style={styles.topbar}>
        <TouchableOpacity onPress={() => {
          closingRef.current = true;
          inkRef.current?.save().finally(onClose);
        }}>
          <Text style={styles.backBtn}>‹ Notebooks</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{notebook.title}</Text>
        <TouchableOpacity>
          <Text style={styles.topBtn}>Focus</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.topBtn}>Templates</Text>
        </TouchableOpacity>
      </View>
      <InkPage
        ref={inkRef}
        pageFilePath={`${notebook.id}_page_0`}
        tool={tool}
        color={color}
        strokeWidth={strokeWidth}
        fingerDrawing={false}
      />
      <Toolbar
        tool={tool}
        color={color}
        strokeWidth={strokeWidth}
        recentTools={recentTools}
        onToolChange={handleToolChange}
        onColorChange={setColor}
        onStrokeWidthChange={setStrokeWidth}
        onUndo={() => inkRef.current?.undo()}
        onRedo={() => inkRef.current?.redo()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#faf7f0' },
  topbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingTop: 48, paddingBottom: 10, backgroundColor: '#f5f0e8', borderBottomWidth: 1, borderBottomColor: '#d9d2c4', gap: 12 },
  backBtn: { color: '#b8860b', fontSize: 16, fontWeight: '600' },
  title: { flex: 1, fontSize: 16, fontWeight: '600', color: '#3a3630', textAlign: 'center' },
  topBtn: { color: '#3a3630', fontSize: 14, fontWeight: '500' },
});
