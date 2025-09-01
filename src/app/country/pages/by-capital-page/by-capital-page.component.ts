import { Component, inject, linkedSignal, resource, signal, } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
// import { RESTCountry } from '../../interfaces/rest-countries.interface';
import { rxResource } from '@angular/core/rxjs-interop';
import { Country } from '../../interfaces/country.interface';
import { firstValueFrom, of, } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',

})
export class ByCapitalPageComponent {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  queryParams = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = linkedSignal<string>( () => this.queryParams );
  router = inject(Router);


countryResource =  rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      console.log({query: params.query});
      if (!params.query) return of([]);

      this.router.navigate(['/country/by-capital'],{
        queryParams: { query: params.query ,
          hola: 'mundo',
          otro: 'parametro'
        }
      })

      return this.countryService.searchByCapital(params.query);
    },
  });




//   countryResource = resource({
//     params: () => ({  query: this.query() }),
//     loader: async({ params }) => {
//       if ( !params.query ) return [];

//       return await firstValueFrom(
//         this.countryService.searchByCapital(params.query)
//       )
//     }

//  });




  // isLoading = signal(false);
  // isError = signal<string|null>(null);
  // countries = signal<Country[]>([]);

  // onSearch( query: string) {

  //   if ( this.isLoading() ) return;

  //   this.isLoading.set(true);
  //   this.isError.set(null);

  //   this.countryService.searchByCapital(query)
  //   .subscribe(
  //     {
  //      next:(value) => {
  //          this.countries.set(value);
  //          this.isLoading.set(false);
  //      },
  //       error: (err) => {

  //         this.isLoading.set(false);
  //         this.countries.set([]);
  //         this.isError.set(`${err} ${query}`);
  //       }
  //     }


  //   );

  // }
}
