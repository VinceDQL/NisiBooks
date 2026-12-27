import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import RNFS from 'react-native-fs';
import { NativeInkCanvas } from '@mathnotes/mobile-ink';
import type { NativeInkCanvasRef } from '@mathnotes/mobile-ink';
import type { ToolId } from '../types';

interface InkPageProps {
  pageFilePath: string;
  tool: ToolId;
  color: string;
  strokeWidth: number;
  fingerDrawing: boolean;
  onChange?: (hasInk: boolean) => void;
}

const TOOL_IDS: Record<ToolId, string> = {
  pen: 'pen',
  highlighter: 'highlighter',
  eraser: 'eraser',
};

export interface InkPageHandle {
  save: () => Promise<void>;
  undo: () => void;
  redo: () => void;
}

const InkPage = forwardRef<InkPageHandle, InkPageProps>(function InkPage(
  { pageFilePath, tool, color, strokeWidth, fingerDrawing, onChange },
  ref,
) {
  const canvasRef = useRef<NativeInkCanvasRef>(null);
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false);
  const dirtyRef = useRef(false);

  const fullPath = `${RNFS.DocumentDirectoryPath}/${pageFilePath}.ink`;

  const save = useCallback(async () => {
    if (!readyRef.current || !dirtyRef.current) return;
    const ok = await canvasRef.current?.persistEngineToFile(fullPath);
    if (ok) dirtyRef.current = false;
  }, [fullPath]);

  useImperativeHandle(
    ref,
    () => ({
      save,
      undo: () => canvasRef.current?.undo(),
      redo: () => canvasRef.current?.redo(),
    }),
    [save],
  );

  useEffect(() => {
    if (!ready) return;
    readyRef.current = true;
    RNFS.exists(fullPath)
      .then(async (exists) => {
        if (exists) await canvasRef.current?.loadEngineFromFile(fullPath);
      })
      .catch(() => {});
  }, [ready, fullPath]);

  useEffect(() => {
    if (!ready) return;
    canvasRef.current?.setTool(TOOL_IDS[tool], strokeWidth, color, tool === 'eraser' ? 'stroke' : undefined);
  }, [ready, tool, color, strokeWidth]);

  const markDirty = useCallback(() => {
    dirtyRef.current = true;
    onChange?.(true);
  }, [onChange]);

  return (
    <View style={styles.container}>
      <NativeInkCanvas
        ref={canvasRef}
        style={styles.canvas}
        drawingPolicy={fingerDrawing ? 'anyinput' : 'pencilonly'}
        backgroundType="blank"
        onCanvasReady={() => setReady(true)}
        onDrawingBegin={markDirty}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1 },
  canvas: { flex: 1 },
});

export default InkPage;
