import { Component } from '@angular/core';
import { InputComponent } from '../input/input';

@Component({
  selector: 'app-message',
  imports: [InputComponent],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
export class Message {
   message="aaa"
  inputValueChanged = (value: string) => {
    this.message = value
  }


}
