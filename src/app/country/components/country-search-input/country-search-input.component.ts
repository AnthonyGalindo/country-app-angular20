  import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';


@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './country-search-input.component.html',

})
export class CountrySearchInputComponent {

  searchEmit = output<string>();
  placeHolder = input<string>('Buscar');
  inicialValue = input<string>('');

  inputValue = linkedSignal<string>(() => this.inicialValue() ?? '' );

  debounceEffect = effect( (limpia) => {
    const value = this.inputValue();

    const timeOut = setTimeout( () => {
      this.searchEmit.emit(value);
    },700);

    limpia( () => {
      clearTimeout(timeOut);
    });

  } )

  // onSearch(value: string) {
  //   this.searchEmit.emit(value);
  // }
}
