import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-lists',
  imports: [NgClass],
  templateUrl: './lists.html',
  styleUrl: './lists.scss',
  standalone: true
})
export class Lists {
skills : Array<string> = ["html","js","Angular","ngrx"]
}
