import { Component, input, output } from '@angular/core';
import { DockerService } from '../models/docker-service';

@Component({
  selector: 'app-service-card',
  imports: [],
  templateUrl: './service-card.html',
  styleUrl: './service-card.css',
})
export class ServiceCard {
  service = input.required<DockerService>();

  removed = output<number>();

  remove() {
    this.removed.emit(this.service().id);
  }
}
