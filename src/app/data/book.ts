interface Book {
  id: number;
  label: string;
  imageUrl?: string;
  keywords: Keyword[];
}

interface Keyword {
  label: string;
  source: string;
  keyword: string;
}
