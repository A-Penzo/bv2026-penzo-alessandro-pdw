import { Component } from '@angular/core';
import { RouterLinkWithHref } from '@angular/router';
import { AppRoutes } from '@core/data';

@Component({
  imports: [RouterLinkWithHref],
  selector: 'app-auth-header',
  styleUrl: './auth-header.scss',
  templateUrl: './auth-header.html',
})
export class AuthHeader {
  protected readonly AppRoutes = AppRoutes;
}
