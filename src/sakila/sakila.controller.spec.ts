import { Test, TestingModule } from '@nestjs/testing';
import { SakilaController } from './sakila.controller';

describe('SakilaController', () => {
  let controller: SakilaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SakilaController],
    }).compile();

    controller = module.get<SakilaController>(SakilaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
