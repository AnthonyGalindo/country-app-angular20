import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";

export class CountryMapper {

 // static RestCountry => country
 static mapCountry( restCountry:RESTCountry ):Country {
  return {
    cca2: restCountry.cca2,
    flag: restCountry.flag,
    flagSvg: restCountry.flags.svg,
    name: restCountry.translations['spa'].common ?? 'No spanish name',
    capital: restCountry.capital,
    population: restCountry.population,
    region: restCountry.region,
    subregion: restCountry.subregion

  };

 }


 // static RestCountry[] => country[]
  static  mapCountries( restCountry:RESTCountry[]  ): Country[] {
    return restCountry.map( this.mapCountry )
  }

}
