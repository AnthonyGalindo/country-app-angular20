import { Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { Region } from '../../interfaces/region-top-interface';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';

function validateQueryParams( queryParam:string ):Region {

  const validRegions: Record<string, Region> = {
    americas:'Americas',
    asia:'Asia',
    europe:'Europe',
    oceania:'Oceania',
    antarctic:'Antarctic',
    africa:'Africa'
  }

  return validRegions[queryParam] ?? 'Americas';

}


@Component({
  selector: 'app-by-region',
  // imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',
  imports: [CountryListComponent, ],
})
export class ByRegionPageComponent {


  public regionFor:{name:Region, estilo:string}[] =  [
    { name: 'Americas', estilo: 'btn-primary' },
    { name: 'Asia', estilo: 'btn-secondary' },
    { name: 'Europe', estilo: 'btn-accent' },
    { name: 'Oceania', estilo: 'btn-info' },
    { name: 'Antarctic', estilo: 'btn-success' },
    { name: 'Africa', estilo: 'btn-warning' },
  ]

  regionService = inject(CountryService);
  // queryRegion = signal<null|Region>('Americas');

  activateRoute =( inject(ActivatedRoute).snapshot.queryParamMap.get('code') ?? '') ;
  queryRegion = linkedSignal<Region>( () => validateQueryParams(this.activateRoute) )
  router = inject(Router);

  regionResource = rxResource({
    params: () => ({ query: this.queryRegion() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);

      this.router.navigate(['/country/by-region'],{
        queryParams: { code: params.query }
      })

      return this.regionService.searchByRegion(params.query).pipe(
        catchError((err) => {
          return of([]);
        })
      );
    },
  });
}
