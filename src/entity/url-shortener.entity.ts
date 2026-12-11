import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('url_shortener')
export class UrlShortenerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  url: string;

  @Column({ unique: true })
  short_code: string;
}
