import { Test, TestingModule } from '@nestjs/testing';
import { SakilaService } from './sakila.service';

describe('SakilaService', () => {
  let service: SakilaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SakilaService],
    }).compile();

    service = module.get<SakilaService>(SakilaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
