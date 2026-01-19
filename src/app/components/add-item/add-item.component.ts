import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.scss']
})
export class AddItemComponent {
  @Output() itemAdded = new EventEmitter<string>();
  itemName: string = '';

  addItem() {
    if (this.itemName.trim()) {
      this.itemAdded.emit(this.itemName.trim());
      this.itemName = '';
    }
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.addItem();
    }
  }
}
