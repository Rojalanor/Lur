export interface SlideProps {
  isActive: boolean;
}

export enum Direction {
  NEXT = 1,
  PREV = -1
}

export interface NavigationState {
  currentIndex: number;
  direction: Direction;
}