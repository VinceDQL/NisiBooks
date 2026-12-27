import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import type { ToolId } from '../types';

interface ToolbarProps {
  tool: ToolId;
  color: string;
  strokeWidth: number;
  recentTools: string[];
  onToolChange: (tool: ToolId) => void;
  onColorChange: (color: string) => void;
  onStrokeWidthChange: (width: number) => void;
  onUndo: () => void;
  onRedo: () => void;
}

const TOOLS: { id: ToolId; label: string }[] = [
  { id: 'pen', label: 'Pen' },
  { id: 'highlighter', label: 'Highlighter' },
  { id: 'eraser', label: 'Eraser' },
];

const COLORS = ['#1a1a1a', '#2563eb', '#dc2626', '#16a34a'];
const WIDTHS = [2, 4, 8];

export default function Toolbar({
  tool, color, strokeWidth, recentTools, onToolChange, onColorChange, onStrokeWidthChange, onUndo, onRedo,
}: ToolbarProps) {
  return (
    <View style={styles.bar}>
      <View style={styles.row}>
        {TOOLS.map(t => (
          <TouchableOpacity
            key={t.id}
            style={[styles.toolBtn, tool === t.id && styles.toolBtnActive]}
            onPress={() => onToolChange(t.id)}>
            <Text style={[styles.toolText, tool === t.id && styles.toolTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
        <View style={styles.spacer} />
        <TouchableOpacity style={styles.undoBtn} onPress={onUndo}>
          <Text style={styles.toolText}>Undo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.undoBtn} onPress={onRedo}>
          <Text style={styles.toolText}>Redo</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        {COLORS.map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.swatch, { backgroundColor: c }, color === c && styles.swatchActive]}
            onPress={() => onColorChange(c)}
          />
        ))}
        <View style={styles.spacer} />
        {WIDTHS.map(w => (
          <TouchableOpacity
            key={w}
            style={[styles.widthDot, { width: 8 + w * 2, height: 8 + w * 2 }, strokeWidth === w && styles.swatchActive]}
            onPress={() => onStrokeWidthChange(w)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: '#f5f0e8', borderTopWidth: 1, borderTopColor: '#d9d2c4', paddingHorizontal: 12, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  toolBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#e8e1d3' },
  toolBtnActive: { backgroundColor: '#1a1a1a' },
  toolText: { color: '#3a3630', fontSize: 13 },
  toolTextActive: { color: '#f5f0e8' },
  spacer: { flex: 1 },
  undoBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  swatch: { width: 28, height: 28, borderRadius: 14 },
  swatchActive: { borderWidth: 2, borderColor: '#b8860b' },
  widthDot: { borderRadius: 50, backgroundColor: '#3a3630', marginHorizontal: 4 },
});
