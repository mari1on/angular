import { Component } from '@angular/core';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Home } from './home/home';
import { Events } from './events/events';

@Component({
  selector: 'app-root',
  imports: [Header, Home, Footer, Events],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
