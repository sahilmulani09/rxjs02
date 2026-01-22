import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app.routing.module';
import { HomiComponent } from './component/home/homi.component';
import { AboutComponent } from './component/about/about.component';
import { TodosComponent } from './component/todos/todos.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { TodosCmpltComponent } from './component/todos-cmplt/todos-cmplt.component';
import{HttpClientModule}from '@angular/common/http'
import { TodosNCmpltComponent } from './component/todos-ncmplt/todos-ncmplt.component';
@NgModule({
  declarations: [
    AppComponent,
    HomiComponent,
    AboutComponent,
    TodosComponent,
    NavbarComponent,
    TodosComponent,
    TodosCmpltComponent,
    TodosNCmpltComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
     AppRoutingModule,
     HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { 

}
