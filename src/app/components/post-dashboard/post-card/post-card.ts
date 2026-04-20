import { Component, Input, input } from '@angular/core';
import { Ipost } from '../../../models/posts';

@Component({
  selector: 'app-post-card',
  imports: [],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
  standalone : true
})
export class PostCard {
@Input() postObj!: Ipost
}
