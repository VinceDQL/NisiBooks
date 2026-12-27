import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Notebook, Page } from './types';

const NOTEBOOKS_KEY = 'nisibooks/notebooks';
const pageKey = (id: string) => `nisibooks/page/${id}`;

export async function listNotebooks(): Promise<Notebook[]> {
  const raw = await AsyncStorage.getItem(NOTEBOOKS_KEY);
  return raw ? (JSON.parse(raw) as Notebook[]) : [];
}

export async function saveNotebooks(notebooks: Notebook[]): Promise<void> {
  await AsyncStorage.setItem(NOTEBOOKS_KEY, JSON.stringify(notebooks));
}

export async function createNotebook(title: string): Promise<Notebook> {
  const notebook: Notebook = {
    id: `nb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  const notebooks = await listNotebooks();
  notebooks.push(notebook);
  await saveNotebooks(notebooks);
  return notebook;
}

export async function loadPage(pageId: string): Promise<Page | null> {
  const raw = await AsyncStorage.getItem(pageKey(pageId));
  return raw ? (JSON.parse(raw) as Page) : null;
}

export async function savePage(page: Page): Promise<void> {
  await AsyncStorage.setItem(pageKey(page.id), JSON.stringify(page));
}
