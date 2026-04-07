import { NewsItem } from './types';

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'La importancia de la tilde en la era digital',
    author: 'Prof. García',
    date: '20 de Marzo, 2024',
    category: 'Noticia',
    summary: '¿Estamos perdiendo la ortografía por culpa de los chats rápidos? Analizamos el impacto de las redes sociales en nuestra escritura.',
    content: 'En la actualidad, la rapidez de la comunicación digital ha llevado a muchos jóvenes a prescindir de las tildes. Sin embargo, una tilde puede cambiar completamente el significado de una frase. No es lo mismo decir "pérdida" que "perdida". La ortografía no es solo una regla caprichosa, sino una herramienta para la claridad del mensaje.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'El boom de la literatura juvenil actual',
    author: 'Elena Martínez',
    date: '18 de Marzo, 2024',
    category: 'Noticia',
    summary: 'Nuevos autores están cautivando a las generaciones más jóvenes con historias que reflejan su realidad.',
    content: 'La literatura juvenil está viviendo una segunda edad de oro. Géneros como la fantasía urbana y el romance contemporáneo están llenando las estanterías de las librerías. Los jóvenes no solo leen, sino que crean comunidades en torno a sus libros favoritos, demostrando que la lectura sigue muy viva.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: '¿Cómo identificar la idea principal de un texto?',
    author: 'Redacción Educativa',
    date: '15 de Marzo, 2024',
    category: 'Aprendizaje',
    summary: 'Guía práctica para mejorar tu comprensión lectora identificando lo más importante de cada párrafo.',
    content: 'La idea principal es el núcleo de un texto. Para encontrarla, debemos preguntarnos: "¿De qué trata principalmente este párrafo?". A menudo se encuentra al principio, pero a veces está implícita. Aprender a distinguirla de las ideas secundarias es clave para un buen resumen.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800'
  }
];

export const OPINION_ARTICLES: NewsItem[] = [
  {
    id: 'o1',
    title: 'El lenguaje inclusivo: ¿Evolución o moda?',
    author: 'Juan Pérez',
    date: '19 de Marzo, 2024',
    category: 'Opinión',
    summary: 'Una reflexión sobre los cambios que experimenta nuestra lengua para adaptarse a los tiempos modernos.',
    content: 'La lengua es un organismo vivo que cambia con la sociedad. El debate sobre el lenguaje inclusivo es intenso, pero lo cierto es que la lengua siempre ha buscado formas de representar mejor la realidad de sus hablantes.',
    image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'o2',
    title: 'Leer en pantalla vs. Leer en papel',
    author: 'Sofía Rodríguez',
    date: '17 de Marzo, 2024',
    category: 'Opinión',
    summary: '¿Realmente entendemos mejor lo que leemos cuando lo tenemos impreso?',
    content: 'Aunque las tablets son cómodas, muchos estudios sugieren que la retención de información es mayor en papel. El tacto y la falta de distracciones digitales ayudan a una inmersión profunda en la lectura.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800'
  }
];
