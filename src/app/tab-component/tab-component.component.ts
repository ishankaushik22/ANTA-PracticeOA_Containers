import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tab-component',
  templateUrl: './tab-component.component.html',
  styleUrl: './tab-component.component.scss'
})
export class TabComponentComponent {
  @Input() title: string = '';
  active = false;
}
