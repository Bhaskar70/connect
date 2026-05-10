import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatShellComponent } from "./components/chat-shell/chat-shell.component";
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LoginComponent, RegisterComponent, ChatShellComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'connect';
}
