import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { ServerList } from './server-list/server-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, ServerList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('compose-studio');
}
