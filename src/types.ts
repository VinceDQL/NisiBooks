export type ToolId = 'pen' | 'highlighter' | 'eraser';

export interface Notebook {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
}

export interface Page {
  id: string;
  notebookId: string;
  index: number;
  strokeData: string | null;
  updatedAt: number;
}
