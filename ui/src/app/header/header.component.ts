import { Component, EventEmitter, Input, Output } from '@angular/core';

export type RestaurantView = 'nearest' | 'nearby';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() activeView: RestaurantView = 'nearest';
  @Output() readonly viewChange = new EventEmitter<RestaurantView>();
}
