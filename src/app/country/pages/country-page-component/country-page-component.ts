import { Component, inject } from '@angular/core';
import { CountryService } from '../../services/country.service';
import { ActivatedRoute,  } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { NotFoundComponent } from "../../../shared/components/notFound/notFound.component";
import { CountryInformationComponent } from './country-information/country-information.component';


@Component({
  selector: 'app-country-page-component',
  imports: [NotFoundComponent, CountryInformationComponent],
  templateUrl: './country-page-component.html',
})
export  class CountryPageComponent {

  countryCode = inject(ActivatedRoute).snapshot.params['cod'];
  countryServices = inject(CountryService);

  countryCodeResource = rxResource({
    params: () => ({query: this.countryCode}),
    stream: ({params}) => {
      return this.countryServices.searchByCountryByAlphaCode(params.query )
    }
  })

 }
