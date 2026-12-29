import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AddItemComponent } from './components/add-item/add-item.component';
import { ChecklistComponent } from './components/checklist/checklist.component';
import { ChecklistItem } from './models/checklist-item.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, AddItemComponent, ChecklistComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  items: ChecklistItem[] = [];
  darkMode = false;

  constructor() {}
  
  ngOnInit() {
    // Cargar datos del localStorage
    const savedItems = localStorage.getItem('checklistItems');
    if (savedItems) {
      this.items = JSON.parse(savedItems);
    } else {
      // Items por defecto
      this.items = [
        { id: 1, name: 'Hice dominadas', completed: false },
        { id: 2, name: 'Busqué trabajo', completed: false }
      ];
      this.saveItems();
    }
    
    // Restaurar preferencia de modo oscuro
    const savedTheme = localStorage.getItem('darkMode');
    this.darkMode = savedTheme === 'true';

    // Generar datos falsos para las últimas 2 semanas de "Hice dominadas"
    this.generateFakeDataForDominadas();

    // Restaurar estado del día actual (después de generar datos falsos)
    this.loadTodayState();
  }

  // Genera datos de prueba: últimos 14 días de "Hice dominadas" marcados como hechos
  private generateFakeDataForDominadas() {
    const today = new Date();
    const itemId = 1; // ID de "Hice dominadas"

    // Últimos 14 días (incluyendo hoy)
    for (let i = 13; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const dateKey = date.toISOString().split('T')[0];

      // Leer registro existente o crear uno nuevo
      const existingRecord = localStorage.getItem(`dailyRecord_${dateKey}`);
      let record: { [itemId: number]: boolean } = {};

      if (existingRecord) {
        record = JSON.parse(existingRecord);
      }

      // Marcar "Hice dominadas" como hecho ese día
      record[itemId] = true;

      localStorage.setItem(`dailyRecord_${dateKey}`, JSON.stringify(record));
    }
    
    // Además, agregar algunos días en diciembre del año pasado para ver multi-mes
    const todayYear = today.getFullYear();
    const decYear = (today.getMonth() === 11) ? todayYear : todayYear - 1;
    const decDaysTrue = [7, 8, 9, 15, 24];
    decDaysTrue.forEach(d => {
      const dDate = new Date(decYear, 11, d);
      dDate.setHours(0,0,0,0);
      const key = dDate.toISOString().split('T')[0];
      const existing = localStorage.getItem(`dailyRecord_${key}`);
      let rec: { [itemId: number]: boolean } = {};
      if (existing) rec = JSON.parse(existing);
      rec[itemId] = true;
      localStorage.setItem(`dailyRecord_${key}`, JSON.stringify(rec));
    });
  }

  private loadTodayState() {
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = localStorage.getItem(`dailyRecord_${today}`);
    
    if (todayRecord) {
      const record: { [itemId: number]: boolean } = JSON.parse(todayRecord);
      this.items.forEach(item => {
        if (record[item.id] !== undefined) {
          item.completed = record[item.id];
        }
      });
    }
  }

  onItemAdded(itemName: string) {
    const newItem: ChecklistItem = {
      id: Date.now(),
      name: itemName,
      completed: false
    };
    this.items.push(newItem);
    this.saveItems();
  }

  onItemToggled(itemId: number) {
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.completed = !item.completed;
      // Crear nueva referencia del array para que Angular detecte el cambio
      this.items = [...this.items];
      this.saveItems();
      this.saveDailyRecord();
    }
  }

  private saveDailyRecord() {
    const today = new Date().toISOString().split('T')[0];
    const record: { [itemId: number]: boolean } = {};
    
    this.items.forEach(item => {
      record[item.id] = item.completed;
    });

    localStorage.setItem(`dailyRecord_${today}`, JSON.stringify(record));
    // Notificar a listeners dentro de la misma ventana que se actualizó el registro diario
    try {
      window.dispatchEvent(new CustomEvent('dailyRecordUpdated', { detail: { date: today } }));
    } catch (e) {
      // no-op en entornos donde window no esté disponible
    }
  }

  onItemDeleted(itemId: number) {
    this.items = this.items.filter(i => i.id !== itemId);
    this.saveItems();
  }

  private saveItems() {
    localStorage.setItem('checklistItems', JSON.stringify(this.items));
  }

   toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('darkMode', this.darkMode.toString());
  }
}
