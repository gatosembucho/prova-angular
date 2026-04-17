import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-main-page',
  imports: [RouterOutlet,Header],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {}
