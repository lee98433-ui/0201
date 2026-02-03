import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-child-a',
  imports: [],
  templateUrl: './child-a.component.html',
  styleUrl: './child-a.component.scss'
})
export class ChildAComponent {
  constructor(
    private router:Router,
    private ActivatedRoute:ActivatedRoute
  ){};
ngOnInit(): void {
  console.log(this.ActivatedRoute.snapshot.queryParamMap.get('id2'))

}
}
