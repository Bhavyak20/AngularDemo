import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'AngularDemo';

  RecivedEmpList:any
  RecivedEmpLocation:any
  RecivedEmpIDs:any

  ReceiveEmpNames(data:string[]){
    console.log(data);
    this.RecivedEmpList=data;
  }
  ReceiveEmpLocation(data:string[]){
    console.log(data);
    this.RecivedEmpLocation=data;
  }
  ReceiveEmpIDs(data:number[]){
    console.log(data);
    this.RecivedEmpIDs=data;
  }
}
