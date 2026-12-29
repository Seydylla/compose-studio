import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface DockerService {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-server-list',
  imports: [FormsModule],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  services = signal<DockerService[]>([]);
  nextId = 1;
  serviceName = signal('');
  serviceImage = signal('');

  count = computed(() => this.services().length)

  addService(name: string, image: string) {

    if(!name.trim() || !image.trim()) {
      return
    }

    const newService: DockerService = {
      id: this.nextId++,
      name: name.trim(),
      image: image.trim()
    };

    this.services.update(list => [...list, newService]);
  }

  submitService() {
    this.addService(
      this.serviceName(),
      this.serviceImage()
    );

    this.serviceName.set('')
    this.serviceImage.set('')
  }

  removeService(id: number) {
    this.services.update(list =>
      list.filter(service => service.id !== id)
    );
  }

  reset() {
    this.services.set([]);
  }

  username = signal('');

}
