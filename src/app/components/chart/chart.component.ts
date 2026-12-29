import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { ChecklistItem } from '../../models/checklist-item.model';

@Component({
  selector: 'app-chart',
  imports: [CommonModule],
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit, OnChanges, OnDestroy {
  @Input() item!: ChecklistItem;

  currentMonth: number;
  currentYear: number;
  weekDays: string[] = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  monthNames: string[] = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  calendarDays: { date: Date | null; completed: boolean }[] = [];

  private handleDailyRecordUpdated = (_e?: Event) => {
    // Actualizar calendario en tiempo real cuando cambia el registro diario
    setTimeout(() => this.generateCalendar(), 50);
  };

  constructor() {
    const today = new Date();
    this.currentMonth = today.getMonth();
    this.currentYear = today.getFullYear();
  }

  ngOnInit() {
    if (typeof window !== 'undefined' && (window as any).addEventListener) {
      window.addEventListener('dailyRecordUpdated', this.handleDailyRecordUpdated as EventListener);
    }
    this.generateCalendar();
  }

  ngOnDestroy() {
    if (typeof window !== 'undefined' && (window as any).removeEventListener) {
      window.removeEventListener('dailyRecordUpdated', this.handleDailyRecordUpdated as EventListener);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['item']) {
      this.generateCalendar();
    }
  }

  previousMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.generateCalendar();
  }

  private generateCalendar() {
    if (!this.item) {
      this.calendarDays = [];
      return;
    }

    this.calendarDays = [];
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    // Días de relleno al principio (para alinear con la semana)
    for (let i = 0; i < firstDayOfMonth; i++) {
      this.calendarDays.push({ date: null, completed: false });
    }

    // Días del mes
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(this.currentYear, this.currentMonth, i);
      date.setHours(0, 0, 0, 0);
      const dateKey = this.getDateKey(date);
      const record = this.getDailyRecord(dateKey);
      const completed = record && record[this.item.id] === true ? true : false;
      this.calendarDays.push({ date, completed });
    }
  }

  private getDailyRecord(dateKey: string): { [itemId: number]: boolean } | null {
    const saved = localStorage.getItem(`dailyRecord_${dateKey}`);
    return saved ? JSON.parse(saved) : null;
  }

  private getDateKey(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }
}
