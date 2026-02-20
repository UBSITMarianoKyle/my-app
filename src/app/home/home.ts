import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  appTitle: string = 'Welcome to Angular 20';
  userImageUrl: string = 'https://scontent.fmnl4-2.fna.fbcdn.net/v/t1.6435-9/87733808_1909496455873766_5801832455560232960_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_ohc=rweXv6DdqPgQ7kNvwE0bv80&_nc_oc=Adm7zdPr7r58SD42_XsHun0Q7Vl6EFwuY-ATSYIF58GLYwqEze6PVd1KxnaKECC8jss&_nc_zt=23&_nc_ht=scontent.fmnl4-2.fna&_nc_gid=VrhDa-bylS8MQ6a8M-NaLw&oh=00_AfvQA45rI6jQIcQ6sJgasekCE3jWfXRHK7zZZbXtBZQNMQ&oe=69BF44EE';
  isHighlighted: boolean = true;
  currentDate: Date = new Date();
}
//Your File	Equivalent Old Name
///home.ts	home.component.ts
//home.html	home.component.html
//home.css	home.component.css
//home.spec.ts	test file (ignore for now)