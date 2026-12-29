import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { ChecklistItem } from '../../models/checklist-item.model';
import { ChartComponent } from '../chart/chart.component';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-checklist',
  imports: [CommonModule, ChartComponent, ConfirmModalComponent],
  templateUrl: './checklist.component.html',
  styleUrls: ['./checklist.component.scss']
})
export class ChecklistComponent {
  @Input() items: ChecklistItem[] = [];
  @Output() itemToggled = new EventEmitter<number>();
  @Output() itemDeleted = new EventEmitter<number>();

  expandedItemId: number | null = null;
  showConfirm = false;
  itemToDeleteId: number | null = null;
  itemToDeleteName = '';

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
    const item = this.items.find(i => i.id === itemId);
    this.itemToDeleteId = itemId;
    this.itemToDeleteName = item ? item.name : '';
    this.showConfirm = true;
  }

  onConfirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.itemDeleted.emit(this.itemToDeleteId);
    }
    this.resetConfirm();
  }

  onCancelDelete() {
    this.resetConfirm();
  }

  private resetConfirm() {
    this.showConfirm = false;
    this.itemToDeleteId = null;
    this.itemToDeleteName = '';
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

  confirmMessage(): string {
    return `¿Estás seguro de que quieres eliminar \"${this.itemToDeleteName}\"? Esta acción no se puede deshacer.`;
  }
}
