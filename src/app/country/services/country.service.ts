
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { catchError, delay, map, Observable, of, tap, throwError, timeout } from 'rxjs';
import { CountryMapper } from '../mappers/country.mapper';
import { Country } from '../interfaces/country.interface';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

 private http = inject(HttpClient);
 private queryCacheCapital = new Map<string,Country[]>();
 private queryCacheCountry = new Map<string,Country[]>();
 private queryCacheRegion = new Map<string,Country[]>();


  searchByCapital( query: string):Observable<Country[]> {
  const wordQuery = query.toLowerCase();

    if( this.queryCacheCapital.has(wordQuery) )
      return of( this.queryCacheCapital.get(wordQuery)! );

   return this.http.get<RESTCountry[]>(`${API_URL}/capital/${wordQuery}`).pipe(
     map(  resp => CountryMapper.mapCountries(resp) ),
     tap( countries => this.queryCacheCapital.set(wordQuery, countries) ),
     catchError(  (error) => {
        console.error('error fetching mas',error);
        return throwError(
          () => new Error('No se pudo obtener paises con ese query') )
     })
    );
 }


  searchByCountry(query: string) {
    const wordQuery = query.toLowerCase();

    if( this.queryCacheCountry.has(wordQuery) )
      return of( this.queryCacheCountry.get(wordQuery) )

    // console.log(`si no esta en la cahe de country me ves ${wordQuery}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${wordQuery}`).pipe(
      map(countries => CountryMapper.mapCountries(countries)),
      tap( (countries) => this.queryCacheCountry.set( wordQuery, countries ) ),
      // delay(3000),
      catchError((error) => {
        console.error('se jalo este error :(', error);
        return throwError(() => new Error('No se pudo obtener es pais anthony im sorry '))
      })
    );
  }


  searchByCountryByAlphaCode(code:string) {
    const url = `${API_URL}/alpha/${code}`;

    return this.http.get<RESTCountry[]>(url).pipe(
      map(countries => CountryMapper.mapCountries(countries) ),
      map( contries => contries[0] ),
      catchError( err => throwError( () => `No se pudo obtener el pais con el  codigo: ${code}` ) )
    )
  }


  searchByRegion( region: string): Observable<Country[]>{
    const regionWord = region.toLowerCase();
    const url = `${API_URL}/region/${regionWord}`;

    if (this.queryCacheRegion.has(regionWord) )
      return of (this.queryCacheRegion.get(regionWord ) ?? [] );

    console.log('si region servios o siii')
    return this.http.get<RESTCountry[]>(url).pipe(
      map( (response) =>  CountryMapper.mapCountries(response)  ),
      delay(3000),
      tap( (countries) => this.queryCacheRegion.set( regionWord, countries )),
       )

  }




}
