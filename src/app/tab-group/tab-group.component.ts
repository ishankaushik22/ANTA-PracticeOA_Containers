import { Component, ContentChildren, QueryList, AfterContentInit } from '@angular/core';
import { TabComponentComponent } from '../tab-component/tab-component.component';

@Component({
  selector: 'app-tab-group',
  templateUrl: './tab-group.component.html',
  styleUrl: './tab-group.component.scss'
})
export class TabGroupComponent implements AfterContentInit {
  @ContentChildren(TabComponentComponent) tabs!: QueryList<TabComponentComponent>;

  ngAfterContentInit() {
    if (this.tabs.length > 0) {
      this.selectTab(this.tabs.first);
    }
  }

  selectTab(tab: TabComponentComponent) {
    this.tabs.forEach(t => t.active = false);
    tab.active = true;
  }
}
