import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.html',
  styleUrl: './child.scss'
})
export class Child {
  @Input() message: string="";
  @Output() notification=new EventEmitter<string>();
  sendData() {
    this.notification.emit("This is from child component");
  }
}
