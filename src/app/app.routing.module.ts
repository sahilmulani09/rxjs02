import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomiComponent } from './component/home/homi.component';
import { AboutComponent } from './component/about/about.component';
import { TodosComponent } from './component/todos/todos.component';
import { TodosCmpltComponent } from './component/todos-cmplt/todos-cmplt.component';
import { TodosNCmpltComponent } from './component/todos-ncmplt/todos-ncmplt.component';

const routes: Routes = [ { path: '', component: HomiComponent }
    , { path: '', 
        component: HomiComponent }
        , { path: 'home', 
        component: HomiComponent }
        , { path: 'about', 
        component: AboutComponent }
        , { path: 'todo', 
        component: TodosComponent }
         , { path: 'todoCmplt', 
        component: TodosCmpltComponent }
         , { path: 'todoNcmplt', 
        component: TodosNCmpltComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
