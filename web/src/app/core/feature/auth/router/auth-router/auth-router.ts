import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthHeader } from '../../component/auth-header/auth-header';
import { AuthLayout } from '../../component/auth-layout/auth-layout';

@Component({
  imports: [RouterOutlet, AuthHeader, AuthLayout],
  selector: 'app-auth-router',
  styleUrl: './auth-router.scss',
  templateUrl: './auth-router.html',
})
export class AuthRouter {}
