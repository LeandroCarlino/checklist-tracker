import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { ChecklistItem } from '../../models/checklist-item.model';

@Component({
  selector: 'app-checklist',
  templateUrl: './checklist.component.html',
  styleUrls: ['./checklist.component.scss']
})
export class ChecklistComponent {
  @Input() items: ChecklistItem[] = [];
  @Output() itemToggled = new EventEmitter<number>();
  @Output() itemDeleted = new EventEmitter<number>();

  expandedItemId: number | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  toggleItem(itemId: number) {
    this.itemToggled.emit(itemId);
    // Forzar actualización del gráfico si está expandido
    if (this.expandedItemId === itemId) {
      setTimeout(() => {
        this.cdr.detectChanges();
      }, 200);
    }
  }

  deleteItem(itemId: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este item?')) {
      this.itemDeleted.emit(itemId);
    }
  }

  toggleDetails(itemId: number) {
    this.expandedItemId = this.expandedItemId === itemId ? null : itemId;
    // Forzar actualización cuando se expande
    if (this.expandedItemId === itemId) {
      setTimeout(() => {
        this.cdr.detectChanges();
      }, 100);
    }
  }
}
