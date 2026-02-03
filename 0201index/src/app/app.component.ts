import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink, RouterLinkActive, Router } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private router:Router){}

  goToTop(){
    this.router.navigate(['/']);
  }


  goToFirst(){
    this.router.navigate(['first']);
  }


  goTOsecond3(){
    this.router.navigate(['second']);
  }

  goToChilda(){
    this.router.navigate(['child-a'])
  }

}
