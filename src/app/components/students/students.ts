import { Component } from '@angular/core';
import { Istd } from '../../models/std';

@Component({
  selector: 'app-students',
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.scss',
  standalone : true
})
export class Students {
stdArr : Array<Istd> = [
  {
    fname : 'jhon',
    lname: 'Doe',
    email : 'jh@gmail.com',
    contact : '873476238476',
    stdId : '987dkjf'
  },
   {
    fname : 'Jul',
    lname: 'Doe',
    email : 'j@gmail.com',
    contact : '8736238476',
    stdId : 'sfg987dkjf'
  } ,{
    fname : 'Aug',
    lname: 'Doe',
    email : 'aigh@gmail.com',
    contact : '875453476238476',
    stdId : 'dfghgh987dkjf'
  }, {
    fname : 'marry',
    lname: 'Doe',
    email : 'mh@gmail.com',
    contact : '876238476',
    stdId : 'lko987dkjf'
  }, {
    fname : 'Ali',
    lname: 'Doe',
    email : 'Ah@gmail.com',
    contact : '9873476238476',
    stdId : 'as987dkjf'
  }, {
    fname : 'mohn',
    lname: 'Doe',
    email : 'mjh@gmail.com',
    contact : '476238476',
    stdId : '9sdfg87dkjf'
  }, {
    fname : 'udi',
    lname: 'Doe',
    email : 'juh@gmail.com',
    contact : '873476238476',
    stdId : '9dgh87dkjf'
  }, {
    fname : 'do',
    lname: 'Doe',
    email : 'djh@gmail.com',
    contact : '873476238476',
    stdId : '9dghy87dkjf'
  }
]
}
