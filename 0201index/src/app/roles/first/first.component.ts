import { ExampleService } from './../../@service/example.service';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-first',
  imports: [],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {
  constructor(
    private router:Router,
    private ExampleService:ExampleService
    // private activateRoute:ActivatedRoute
  ){}//依賴注入
  getData!:string


goToSecond(){
  this.router.navigate(['/second']);//ts寫法
}

ngOnInit(): void {
  // console.log(
  //   this.activateRoute.snapshot.paramMap.get('id'));




}



}
