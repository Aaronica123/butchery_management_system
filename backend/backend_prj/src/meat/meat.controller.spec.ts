import { Test, TestingModule } from '@nestjs/testing';
import { MeatController } from './meat.controller.js';
import { MeatService } from './meat.service.js';

describe('MeatController', () => {
  let controller: MeatController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeatController],
      providers: [MeatService],
    }).compile();

    controller = module.get<MeatController>(MeatController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
