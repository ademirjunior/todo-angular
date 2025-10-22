import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome {

  pageParam: string = '';

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.pageParam = this.route.snapshot.params['name'];

  }

}
