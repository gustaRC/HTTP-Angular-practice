import { Component, OnInit } from '@angular/core';

import { CarsListService } from '../services/cars-list-service.service';
import { error } from 'console';
import { CarsList } from '../module/cars-list';

@Component({
  selector: 'app-component-cars-list',
  templateUrl: './component-cars-list.component.html',
  styleUrls: ['./component-cars-list.component.scss']
})
export class ComponentCarsListComponent implements OnInit {

  //VARIAVEL Q APARECERA NO HTML
  listCars: Array<CarsList> = []

  // CHAMANDO O SERVICE
  constructor( private carsListService: CarsListService ) { }

  ngOnInit(): void {
    // TRATAMENTO DO ENVIO DE INFOMRAÇÕES DO EMIT UTILIZANDO SUBSCRIBE
    // this.carsListService.emitEvent.subscribe(
      //   res => this.testeSubscribeRes(res)
      //   )
      //   this.listCars = this.carsListService.showAnyList()

      //GET INICIAL DA APLICAÇÃO
      this.carsListService.getList().subscribe(
        res => this.listCars = res,
        error => error
      )

      //ATENDE A REQUISIÇÃO DA FUNÇÃO addList() DO COMPONENT add-list-component
      //NOS NÃO PUXAMOS DO BACKEND A INFORMAÇÃO, NOS SIMULAMOS ISSO SIMPLESMENTE
      //DANDO UM PUSH A LISTA listCars CRIADA AQ MSM NESTE COMPONENT
      //ENTÃO PARECE Q ESTAMOS ATUALIZANDO EM TEMPO REAL A LISTA PUXANDO DO BACKEND, POREM NN
      this.carsListService.emitirValor.subscribe(
        res => {
        this.txtSubscribeRes(res)
        return this.listCars.push(res)
      }
    )
  }

  //TEXTO PARA TRATAMENTO
  txtSubscribeRes(v: {modelo: string, ano: number}) {
    alert(`Foi adicionado a lista de carros: Modelo: ${v.modelo} - Ano: ${v.ano}`)
  }


  //FUNÇÃO DELETE
  deleteList(id: number) {
    return this.carsListService.deleteItemList(id).subscribe(
      res => {
        this.listCars = this.listCars.filter(
          item => {
            //tudo q for diferente de id será salvo, ou seja, o id mencionado será excluido da lista
            return id !== item.id
          }
        )
      },
      error => error
    )
  }

  confirmEditModelo(modelo: string, ano: number, id: number) {
    this.carsListService.putItemListModelo(modelo, ano,id).subscribe(
      res => res,
      error => error
    )
  }

  confirmEditAno(modelo: string ,ano: number, id: number) {
    this.carsListService.putItemListAno(modelo, ano, id).subscribe(
      res => res,
      error => error
    )
  }





  // FIRULA - BOTÃO PARA APARECER/DESAPARECER A LISTA
  booleanVariable: boolean = false

  buttonAction() {
    if (this.booleanVariable) {
      this.booleanVariable = false
    } else {
      this.booleanVariable = true
    }
  }

}
