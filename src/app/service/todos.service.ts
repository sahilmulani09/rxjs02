import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Itodo } from '../component/modules/todo';

@Injectable({
  providedIn: 'root'
})
export class TodosService {

  BASE_URL:string=environment.BASE_URL
  todos_URL: string=`${this.BASE_URL}/todos`
 
  constructor(
private _HttpClientModule : HttpClient
  )

  { }
gettodos():Observable<Itodo[]>{
return this._HttpClientModule.get<Itodo[]>(this.todos_URL)
}

getComplitedtod():Observable<Itodo[]>{
  return this.gettodos().pipe(
   map(arr=>{
    let complited= arr.filter(a=>{
      return a.completed
    })
    return complited
   }) 
  )
}
ComplitedTrue(){
  return this.gettodos().pipe(
    map(t => t.filter(x => x.completed))
  );
}


notcomplited() {
  return this.gettodos().pipe(
    map(t => t.filter(x => !x.completed))
  );
}


}
