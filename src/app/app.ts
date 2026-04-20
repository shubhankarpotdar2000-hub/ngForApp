import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lists } from "./components/lists/lists";
import { Students } from "./components/students/students";
import { PostDashboard } from "./components/post-dashboard/post-dashboard";
import { setThrowInvalidWriteToSignalError } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-root',
  imports: [Lists, Students, PostDashboard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ngForApp');

  counter = signal(2)
  // counter : number = 10
  // counter : number = 10
  

  onClick(){
    // this.counter++

    // this.counter.update((val)=> {
    //   return val + 1
    // })
    // this.counter++
     this.counter.update((val)=>{
      return val * 3
     })
  }
}
