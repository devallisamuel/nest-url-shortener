import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
} from 'class-validator';

export class CreateUrlDto {
  @ApiProperty({
    description: 'The long URL to shorten',
    example: 'https://example.com/some/very/long/path?query=1',
  })
  @IsString()
  @IsUrl()
  @IsNotEmpty()
  url: string;

  @ApiPropertyOptional({
    description:
      'Custom short code (3-32 characters: letters, numbers, "-" or "_"). A random one is generated when omitted.',
    example: 'my-link_1',
    minLength: 3,
    maxLength: 32,
    pattern: '^[A-Za-z0-9_-]{3,32}$',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{3,32}$/, {
    message:
      'short_code must be 3-32 characters and contain only letters, numbers, "-" or "_"',
  })
  short_code?: string;
}
