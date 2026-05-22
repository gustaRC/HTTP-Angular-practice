import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HttpClientModule} from "@angular/common/http"
import { FormsModule } from '@angular/forms';
import { ComponentCarsListComponent } from './component-cars-list/component-cars-list.component';
import { AddListComponentComponent } from './add-list-component/add-list-component.component';

@NgModule({
  declarations: [
    AppComponent,
    ComponentCarsListComponent,
    AddListComponentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
