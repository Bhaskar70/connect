import { Component } from '@angular/core';
import { ProfileInfoComponent } from "../profile-info/profile-info.component";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ProfileInfoComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
openProfile = false
}
