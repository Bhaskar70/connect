import { Component } from '@angular/core';
import { NavbarComponent } from "../navbar/navbar.component";
import { SidenavComponent } from "../sidenav/sidenav.component";

@Component({
  selector: 'app-chat-shell',
  standalone: true,
  imports: [NavbarComponent, SidenavComponent],
  templateUrl: './chat-shell.component.html',
  styleUrl: './chat-shell.component.scss'
})
export class ChatShellComponent {

}
