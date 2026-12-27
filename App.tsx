import React, { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NotebookListScreen from './src/components/NotebookListScreen';
import NotebookScreen from './src/components/NotebookScreen';
import type { Notebook } from './src/types';

function App() {
  const [openNotebook, setOpenNotebook] = useState<Notebook | null>(null);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        {openNotebook ? (
          <NotebookScreen
            notebook={openNotebook}
            onClose={() => setOpenNotebook(null)}
          />
        ) : (
          <NotebookListScreen onOpenNotebook={setOpenNotebook} />
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
