import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  
  title = 'rxjs02'
   OurInterval = new Observable((observer)=>{
    let count = 0 
    setInterval(()=>{
      observer.next(count);
      count++
      if(count ===4){
        observer.complete()
      }
      if(count == 10){
        observer.error(`error: Deviels Error`)
      }
    },1000)
   })
  ngOnInit(): void {
// this.OurInterval.subscribe({
//   next : num =>{
//     console.log(num)
//   },
//     error:err=>{
//   console.log(err)
//  },
//  complete:()=>{
//   console.log(`observeblle comp lete`)
//  }
// })

   }
}
