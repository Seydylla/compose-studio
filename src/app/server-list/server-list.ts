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

  addService(serviceName: string) {
    const newService: DockerService = {
      id: this.nextId++,
      name: 'Web service',
      image: serviceName
    };

    this.services.update(list => [...list, newService]);
  }

  removeService(id: number) {
    this.services.update(list =>
      list.filter(service => service.id != id)
    );
  }

  reset() {
    this.services.set([]);
  }

}
