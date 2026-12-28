import { Component, signal, computed } from '@angular/core';
interface DockerService {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-server-list',
  imports: [],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  services = signal<DockerService[]>([]);
  nextId = 1;

  count = computed(() => this.services().length)

  addService(name: string, image: string) {
    const newService: DockerService = {
      id: this.nextId++,
      name: name,
      image: image
    };

    this.services.update(list => [...list, newService]);
  }

  removeService(id: number) {
    this.services.update(list =>
      list.filter(service => service.id !== id)
    );
  }

  reset() {
    this.services.set([]);
  }

}
