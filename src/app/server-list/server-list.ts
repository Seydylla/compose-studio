import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-server-list',
  imports: [],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  count = signal(0);

  remain = computed(() => 5 - this.count());
  isFull = computed(() => this.count() >= 5);
  update(){
    if(!this.isFull()) {
      this.count.update(v => v + 1)
    }
  }
  remove(){
    if(this.count() >= 0) {
      this.count.update(v => v - 1)
    }
  }

  reset(){
    this.count.set(0)
  }
}
