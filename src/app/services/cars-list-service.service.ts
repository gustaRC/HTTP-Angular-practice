import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CarsList } from '../module/cars-list';

@Injectable({
  providedIn: 'root'
})
export class CarsListService {

  private urlCars: string = "http://localhost:3000/cars"

  //  EMITINDO EVENTO - IRA ENVIAR ALGO Q DESIGNARMOS
  emitirValor = new EventEmitter()

  // private AnyList: Array<{modelo: string, ano: number}> = [
  //   {modelo: "Celta", ano: 2004},
  //   {modelo: "Palho", ano: 2001},
  //   {modelo: "Fiat Uno", ano: 1994},
  // ]

  constructor( private http: HttpClient) { }

  // showAnyList() {
  //   return this.AnyList
  // }

  getList(): Observable<Array<CarsList>> {
    return this.http.get<Array<CarsList>>(this.urlCars).pipe(
      res => res,
      err => err
    )
  }

  // addItemAnyList(val1: string, val2: number) {
  //   const value = {modelo: val1, ano: val2}
  //   this.listAlert(value)
  //   this.AnyList.push(value)
  // }

  pushItemList(val1: string, val2: number): Observable<CarsList> {
    //ENVIANDO DADOS COM O METODO post
    return this.http.post<CarsList>(this.urlCars, {modelo: val1, ano: val2}).pipe(
      res => res,
      error => error
    )
  }

  putItemListModelo(modeloPut: string, anoPut:number,id: number): Observable<CarsList> {
    //ENVIANDO DADOS COM O METODO put
    return this.http.put<CarsList>(`${this.urlCars}/${id}`, {modelo: modeloPut, ano: anoPut}).pipe(
      res => res,
      error => error
    )
  }

  putItemListAno(modeloPut: string, anoPut: number, id: number): Observable<CarsList> {
    //ENVIANDO DADOS COM O METODO put
    return this.http.put<CarsList>(`${this.urlCars}/${id}`, {modelo: modeloPut, ano: anoPut}).pipe(
      res => res,
      error => error
    )
  }

  deleteItemList(id: number): Observable<CarsList> {
    //DELETANDO DADOS COM O METODO delete
    return this.http.delete<CarsList>(`${this.urlCars}/${id}`).pipe(
      res => res,
      error => error
    )
  }

  listAlert(v: CarsList) {
    //EMITINDO/ENVIANDO O VALOR Q FOR ATRIBUIDO
    alert(`Adicionando item... Modelo: ${v.modelo} - Ano: ${v.ano}`)
    return this.emitirValor.emit(v)
  }


}
