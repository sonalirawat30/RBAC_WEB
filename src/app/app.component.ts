import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HeadersComponent } from 'src/shared/headers/headers.component';
import { SidenavComponent } from 'src/shared/sidenav/sidenav.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [CommonModule, HeadersComponent, SidenavComponent, RouterOutlet],
})
export class AppComponent {
  title = 'RBAC_Assessment';
   isLoginPage = false;
  private router = inject(Router);
 
  ngOnInit(): void {
     this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        this.isLoginPage = event.urlAfterRedirects.includes('login');
      });
  }
}
