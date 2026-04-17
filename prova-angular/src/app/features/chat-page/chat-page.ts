import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { Header } from '../../shared/header/header';
import { InputComponent } from '../../components/input/input';

@Component({
  selector: 'app-chat-page',
  imports: [InputComponent],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css',
})
export class ChatPage {


}
