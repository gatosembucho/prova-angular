import { Component, EventEmitter,Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl,FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { LoginDto } from '../../domain/user-interfaces';
import { AuthApi } from '../../domain/auth.api';

@Component({
  selector: 'app-subscribe-page',
  imports: [],
  templateUrl: './subscribe-page.html',
  styleUrl: './subscribe-page.css',
})
export class SubscribePage {
  @Output()
  dataChange: EventEmitter<string> = new EventEmitter();

  constructor(private authApi: AuthApi, private router: Router) { }

  subscribeForm : FormGroup = new FormGroup({
    name: new FormControl('',[Validators.required]),
    email: new FormControl('',[Validators.required]),
    telephone: new FormControl('',[Validators.required]),
    birthday: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required]),
  })

  get Name() {
    return this.subscribeForm.get("name")
  }

  get Email() {
    return this.subscribeForm.get("email")
  }

  get Telephone() {
    return this.subscribeForm.get("telephone")
  }

  get Birthday() {
    return this.subscribeForm.get("birthday")
  }

  get Password() {
    return this.subscribeForm.get("password")
  }

  subscribe(){
    if (!this.subscribeForm.valid){
      alert('Alguns campos estão invalidos');
      return;
    }


  const data: LoginDto = {
    name: this.Name?.value,
    email: this.Email?.value,
    telephone: this.Telephone?.value,
    birthday: this.Birthday?.value,
    password: this.Password?.value,
  }

  this.authApi.subscribe(data).subscribe({
    next: () => {
      alert('Cadastro realizado com sucesso');
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.error('Cadastro falhou', err);
      alert('Cadastro falhou: ' + (err.error?.message || 'Erro desconhecido'))
    }


  });
}
}
