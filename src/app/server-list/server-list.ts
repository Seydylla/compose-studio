import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DockerService } from '../models/docker-service';
import { ServiceCard } from '../service-card/service-card';

@Component({
  selector: 'app-server-list',
  imports: [FormsModule, ServiceCard],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  services = signal<DockerService[]>([]);
  nextId = 1;
  serviceName = signal('');
  serviceImage = signal('');
  serviceHost = signal<number | null>(8080);
  servicePort = signal<number | null>(80);

  count = computed(() => this.services().length)

  addService(
    name: string,
    image: string,
    host: number | null,
    port: number | null
  ) {
    if (!name.trim() || !image.trim()) {
      return false;
    }

    if (!this.isValidPort(host) ||
        !this.isValidPort(port)) {
      return false;
    }

    const newService: DockerService = {
      id: this.nextId++,
      name: name.trim(),
      image: image.trim(),
      host: host,
      port: port
    };

    this.services.update(list => [...list, newService]);

    return true;
  }

  submitService() {
    const success = this.addService(
      this.serviceName(),
      this.serviceImage(),
      this.serviceHost(),
      this.servicePort()
    );

    if (!success) {
      return;
    }

    this.serviceName.set('');
    this.serviceImage.set('');
    this.serviceHost.set(8080);
    this.servicePort.set(80);
  }

  removeService(id: number) {
    this.services.update(list =>
      list.filter(service => service.id !== id)
    );
  }

  reset() {
    this.services.set([]);
  }

  isValidPort(port: number | null): port is number {
    return port !== null &&
          Number.isInteger(port) &&
          port >= 1 &&
          port <= 65535;
  }

  isValid = computed(() =>
    this.serviceName().trim() !== '' &&
    this.serviceImage().trim() !== '' &&
    this.isValidPort(this.serviceHost()) &&
    this.isValidPort(this.servicePort())
  );

}
