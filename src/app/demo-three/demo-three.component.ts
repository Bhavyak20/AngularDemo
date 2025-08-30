import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-demo-three',
  templateUrl: './demo-three.component.html',
  styleUrls: ['./demo-three.component.css']
})
export class DemoThreeComponent {
@Output('sendData') EmpNames=new EventEmitter<string[]>();
@Output ('sendlocation') EmpLocation=new EventEmitter<string[]>();
@Output ('sendEmpIDs') EmpIDs=new EventEmitter<number[]>();


EmployeDeatils(){
  this.EmpNames.emit(["sagar","Deva","Priya"]);
}
EmployeLocation(){
  this.EmpLocation.emit(["Pune","Mumbai","Banglore"]);
}

EmployeIDs(){
  this.EmpIDs.emit([101,102,103]);
}

}