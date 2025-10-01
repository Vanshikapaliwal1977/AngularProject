import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.css']
})
export class ProjectCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() source = '#';
  @Input() live = '#';
  @Input() details = '#';
  @Input() demo = '#';
  @Input() tags: string[] = [];
}
