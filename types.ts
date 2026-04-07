export interface NewsItem {
  id: string;
  title: string;
  author: string;
  date: string;
  category: 'Noticia' | 'Opinión' | 'Aprendizaje';
  content: string;
  image: string;
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
