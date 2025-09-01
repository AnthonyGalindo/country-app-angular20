import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { catchError, firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {

  countryService = inject(CountryService)
  // query = signal<string>('');
  activatedRoute = inject(ActivatedRoute);
  queryParams = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = linkedSignal<string>(() =>this.queryParams );
  router = inject(Router);


  // onSearch(valor: string) {
  //   console.log(valor);

  // }

  countrysResource = rxResource({
    params: () => ({ query: this.query() }),
    stream:  ({ params }) => {
      console.log({query: params.query});
      if (!params.query ) return of([]);

      this.router.navigate(['/country/by-country'],{
        queryParams: { query: params.query  }
      })

      return this.countryService.searchByCountry( params.query )
    }

  });



}




