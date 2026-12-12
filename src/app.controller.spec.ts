import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CreateUrlDto } from './dto/create-url.dto';

describe('AppController', () => {
  let controller: AppController;
  const service = { getUrl: jest.fn(), createUrl: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: service }],
    }).compile();

    controller = app.get(AppController);
  });

  it('getUrl delegates to the service', async () => {
    service.getUrl.mockResolvedValue('https://example.com');

    await expect(controller.getUrl('abc1234')).resolves.toBe(
      'https://example.com',
    );
    expect(service.getUrl).toHaveBeenCalledWith('abc1234');
  });

  it('createUrl delegates to the service', async () => {
    service.createUrl.mockResolvedValue('abc1234');
    const dto = { url: 'https://example.com' };

    await expect(controller.createUrl(dto as CreateUrlDto)).resolves.toBe(
      'abc1234',
    );
    expect(service.createUrl).toHaveBeenCalledWith(dto);
  });
});
