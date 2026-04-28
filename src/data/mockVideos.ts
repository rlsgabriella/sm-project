export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  duration: string;
}

export const mockVideos: Video[] = [
  {
    id: "1",
    title: "Boas-vindas [Diagnóstico e aproximação}",
    thumbnail: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=800&auto=format&fit=crop",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "3:36"
  },
  {
    id: "2",
    title: "Como criamos (Linhas editoriais e calendário)",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "4:08"
  },
  {
    id: "3",
    title: "Colhendo e Plantando (o que são as métricas e como replicamos resultados)",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "3:12"
  },
  {
    id: "4",
    title: "Interpretando suas métricas",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "3:41"
  }
];
