import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  messages: string[] = ['Monk', 'Ohayou~', 'El bibos', 'Chieebsh'];
  message: string = this.messages[Math.floor(Math.random() * this.messages.length)];
}
