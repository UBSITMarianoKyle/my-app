import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { UserInteraction } from "./user-interaction/user-interaction";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, UserInteraction],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
