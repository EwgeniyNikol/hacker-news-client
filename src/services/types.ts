export interface Story {
  id: number;
  title: string;
  by: string;
  time: number;
  score: number;
  descendants: number;
  type: string;
  url?: string;
  kids?: number[];
  text?: string;
  deleted?: boolean;
  dead?: boolean;
}

export interface Comment {
  id: number;
  by: string;
  time: number;
  text: string;
  kids?: number[];
  parent: number;
  type: string;
  deleted?: boolean;
  dead?: boolean;
}
