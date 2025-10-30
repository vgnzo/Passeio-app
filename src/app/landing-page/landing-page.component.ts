import { Component } from '@angular/core';
import { Profile } from './profile.model';
import { Router } from '@angular/router';
import { AuthgoogleService } from '../authgoogle.service';

@Component({
  selector: 'app-landing-page',
  standalone: false,
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {


  profile: Profile | undefined;


  constructor(
    private router :Router,
    private loginService: AuthgoogleService){

  }

  navegar(){
    this.router.navigate(['/paginas/galeria']);
  }


  logarComGoogle(){
    this.loginService.login();
  }


  isLoggedIn(): boolean{
    const dadosGoogle = this.loginService.getLoggedProfile();
    console.log("Dados Google: ", dadosGoogle);
    this.profile = this.loginService.getLoggedProfile();
    return !!this.profile;
  }


}
