export type Command =
  | 'bold'
  | 'italic'
  | 'underline'
  | 'h1'
  | 'h2'
  | 'paragraph'
  | 'ul'
  | 'ol'
  | 'code'
  | 'link'
  | 'undo'
  | 'redo';

export interface EditorProps {
  initialHTML?: string;
  onChange?: (html: string) => void;
}