import { Component } from '@angular/core';

@Component({
  selector: 'app-server-list',
  imports: [],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  serviceCount = 0
  addService(){
    this.serviceCount++
  }

  resetCounter(){
    this.serviceCount=0
  }

  decreaseCounter(){
    this.serviceCount--
  }
}
