export interface ChecklistItem {
  id: number;
  name: string;
  completed: boolean;
}

export interface DailyRecord {
  date: string;
  items: { [itemId: number]: boolean };
}
