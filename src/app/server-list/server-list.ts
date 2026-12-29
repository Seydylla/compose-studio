import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface DockerService {
  id: number;
  name: string;
  image: string;
  host: number;
  port: number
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
  serviceHost = signal<number>(8080);
  servicePort = signal<number>(80);

  count = computed(() => this.services().length)

  addService(name: string, image: string, host: number, port: number) {

    if(!name.trim() || !image.trim()) {
      return
    }

    const newService: DockerService = {
      id: this.nextId++,
      name: name.trim(),
      image: image.trim(),
      host: host,
      port: port
    };

    this.services.update(list => [...list, newService]);
  }

  submitService() {
    this.addService(
      this.serviceName(),
      this.serviceImage(),
      this.serviceHost(),
      this.servicePort()
    );

    this.serviceName.set('')
    this.serviceImage.set('')
    this.serviceHost.set(8080)
    this.servicePort.set(80)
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
