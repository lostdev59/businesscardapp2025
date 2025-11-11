import { Component, Input } from '@angular/core';
import { BusinessCardCreateDto } from '../../models/business-card.model';

@Component({
  selector: 'app-card-preview',
  templateUrl: './card-preview.component.html',
  styleUrls: ['./card-preview.component.css']
})
export class CardPreviewComponent {
  @Input() card!: BusinessCardCreateDto;
}
