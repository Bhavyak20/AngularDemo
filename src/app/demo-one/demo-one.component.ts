import { HtmlParser } from '@angular/compiler';
import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-one',
  templateUrl: './demo-one.component.html',
  styleUrls: ['./demo-one.component.css']
})
export class DemoOneComponent {
  offcieimg="https://static.ambitionbox.com/api/v2/photo/bXYySUdKSU5YRHZZOERXVU5FVjQ2QT09";
  ImgCaption="WorkPlace"
  imgLink = this.offcieimg;

  isChecked = false;
  Organizationname: any;
   selectedValue = 3;
  
  
  EventFunction(type:any, event: any) {
    console.log(`${type} is changed to: ` +event);
  }
  
  
}

