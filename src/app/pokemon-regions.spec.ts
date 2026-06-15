import { TestBed } from '@angular/core/testing';

import { PokemonRegions } from './pokemon-regions';

describe('PokemonRegions', () => {
  let service: PokemonRegions;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokemonRegions);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
