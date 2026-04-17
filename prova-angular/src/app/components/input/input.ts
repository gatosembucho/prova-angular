import { Component, EventEmitter,  Input,  input,  Output } from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class InputComponent {

  @Input()
  Value: string = "";

  @Output()
  changed: EventEmitter<string> = new EventEmitter();

  onInputChange = (value:any) =>{
    const stringValue = value.srcElement?.value;
    this.changed.emit(stringValue)
  }



}
