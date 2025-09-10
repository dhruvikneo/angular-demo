import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   
import { PostsService, Post } from './services/posts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],  
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  posts: Post[] = [];
  loading = true;

  constructor(private postsService: PostsService) {}

  ngOnInit(): void {
    this.postsService.getPosts().subscribe((data) => {
      this.posts = data;
      this.loading = false;
    });
  }
}
