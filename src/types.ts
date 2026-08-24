export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  images?: string[]; // Multiple images including process shots
  material: string;
  dimensions: string;
  year: string;
  finish: string;
  hasStarDrawing?: boolean; // Highlight star drawing option
  highlightedSentence?: string; // Highlighted sentence with 3px solid underline & 1.5s motion
}
