import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from './test-utils/nestjs-typeorm.mock';
import { AppService } from './app.service';
import { UrlShortenerEntity } from './entity/url-shortener.entity';

describe('AppService', () => {
  let service: AppService;
  const repo = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppService,
        { provide: getRepositoryToken(UrlShortenerEntity), useValue: repo },
      ],
    }).compile();

    service = module.get(AppService);
    // keep test output clean
    jest.spyOn(service['logger'], 'log').mockImplementation();
    jest.spyOn(service['logger'], 'error').mockImplementation();
  });

  describe('getUrl', () => {
    it('returns the original url for a known short code', async () => {
      repo.findOne.mockResolvedValue({ url: 'https://example.com' });

      await expect(service.getUrl('abc1234')).resolves.toBe(
        'https://example.com',
      );
      expect(repo.findOne).toHaveBeenCalledWith({
        where: { short_code: 'abc1234' },
      });
    });

    it('throws BadRequestException for an unknown short code', async () => {
      repo.findOne.mockResolvedValue(null);

      await expect(service.getUrl('nope')).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('throws BadRequestException when the repository fails', async () => {
      repo.findOne.mockRejectedValue(new Error('db down'));

      await expect(service.getUrl('abc')).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });
  });

  describe('createUrl', () => {
    it('generates a 7-char url-safe code when none is supplied', async () => {
      repo.create.mockImplementation((dto: object) => dto);
      repo.save.mockImplementation((row: object) => Promise.resolve(row));

      const code = await service.createUrl({
        url: 'https://example.com',
      });

      expect(code).toMatch(/^[A-Za-z0-9_-]{7}$/);
      expect(repo.save).toHaveBeenCalledWith(
        expect.objectContaining({
          url: 'https://example.com',
          short_code: code,
        }),
      );
    });

    it('keeps a supplied short code', async () => {
      repo.create.mockImplementation((dto: object) => dto);
      repo.save.mockImplementation((row: object) => Promise.resolve(row));

      const code = await service.createUrl({
        url: 'https://example.com',
        short_code: 'my-link',
      });

      expect(code).toBe('my-link');
    });

    it('throws BadRequestException when saving fails', async () => {
      repo.create.mockImplementation((dto: object) => dto);
      repo.save.mockRejectedValue(new Error('duplicate key'));

      await expect(
        service.createUrl({ url: 'https://example.com' }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });
});
