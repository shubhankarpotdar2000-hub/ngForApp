import { Component } from '@angular/core';
import { PostCard } from "./post-card/post-card";
import { Ipost } from '../../models/posts';
import { postData } from '../../consts/posts';

@Component({
  selector: 'app-post-dashboard',
  imports: [PostCard],
  templateUrl: './post-dashboard.html',
  styleUrl: './post-dashboard.scss',
  standalone : true
})
export class PostDashboard {

  postArr : Array<Ipost> = postData
}
