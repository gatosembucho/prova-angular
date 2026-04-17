import { Routes } from '@angular/router';
import { MainPage } from './features/main-page/main-page';
import { SubscribePage } from './features/subscribe-page/subscribe-page';
import { LoginPage } from './features/login-page/login-page';
import { ChatPage } from './features/chat-page/chat-page';
import { ContactPage } from './features/contact-page/contact-page';

export const routes: Routes = [
  {path: '', component: MainPage, children:[
    {path: 'chat', component: ChatPage},
    {path: 'contacts', component: ContactPage},

  ]},



  {path: 'login', component: LoginPage},
  {path: 'subscribe', component: SubscribePage},

];
