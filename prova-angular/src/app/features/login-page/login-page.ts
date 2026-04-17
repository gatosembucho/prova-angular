import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthApi } from '../../domain/auth.api';
import { FormGroup,FormControl, Validators } from '@angular/forms';
import { LoginDto } from '../../domain/user-interfaces';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  constructor(
    private api: AuthApi,
    private router: Router
  ){}

  protected isSubscribe: boolean = false;

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required]),
  })

  get Email(){
    return this.loginForm.get("email")
  }
  get Password(){
    return this.loginForm.get("password")
  }

  formAction = () => {
    if(this.isSubscribe)
      return this.subscribe();
    return this.login()
  }

 login = () => {

    if(!this.loginForm.valid)
    {
      alert("Nem todos os campos são validos!");
      return
    }
    const data: LoginDto = {
      password: this.Password?.value,
      email: this.Email?.value
    }

    this.api.login(data).subscribe(
      res => {
        sessionStorage.setItem("token", res);
        this.router.navigate(['']);
      }
    );
  }

  subscribe = () => {
    if(!this.loginForm.valid)
    {
      alert("Nem todos os campos são validos!");
      return
    }

  }

}


