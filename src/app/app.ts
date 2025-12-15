import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Card } from "./card/card";
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { 

  collegename="AmalJyothi"
  person={
    name:'Agns',
    email:'agns123@mail.com',
    phone: '123456782',
  }
  protected readonly title = signal('project2');
}