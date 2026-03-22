import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TabGroupComponent } from './tab-group/tab-group.component';
import { TabComponentComponent } from './tab-component/tab-component.component';

@NgModule({
  declarations: [
    AppComponent,
    TabGroupComponent,
    TabComponentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
