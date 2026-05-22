import { Component, OnInit } from '@angular/core';
import { CarsListService } from '../services/cars-list-service.service';
import { error } from 'console';

@Component({
  selector: 'app-add-list-component',
  templateUrl: './add-list-component.component.html',
  styleUrls: ['./add-list-component.component.scss']
})
export class AddListComponentComponent implements OnInit {

  modeloInput: string = ''
  anoInput: number = 0

  constructor(private carsListService: CarsListService) { }

  ngOnInit(): void {
  }

  addList(val1: string, val2: number) {
    //PEGANDO DADOS DO post COM O METODO subscribe
    return this.carsListService.pushItemList(val1, val2).subscribe(
      //NOTIFICA QUE TEM ALGO NOVO NA LISTA
      res => this.carsListService.listAlert(res),
      error => error
    )
  }
}
