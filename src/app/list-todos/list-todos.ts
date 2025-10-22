import { DatePipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';

export class Todo {

  constructor(
    public id: number,
    public description: string,
    public done: boolean,
    public targetDate: Date
  ) {}

}

@Component({
  selector: 'app-list-todos',
  imports: [DatePipe, NgFor],
  templateUrl: './list-todos.html',
  styleUrl: './list-todos.css'
})

export class ListTodos {

  todos = [
    new Todo(1, 'Learn Angular', true, new Date()),
    new Todo(2, 'Learn TypeScript', false, new Date()),
    new Todo(3, 'Build an Angular App', false, new Date())
  ];

}