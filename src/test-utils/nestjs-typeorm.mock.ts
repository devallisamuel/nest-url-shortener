// @nestjs/typeorm v12 is ESM-only and Jest cannot load it on Node < 24.9.
// Tests swap it for this minimal stand-in that keeps Nest's DI working.
import { Inject } from '@nestjs/common';

interface EntityLike {
  name: string;
}

export const getRepositoryToken = (entity: EntityLike) =>
  `${entity.name}Repository`;

export const InjectRepository = (entity: EntityLike) =>
  Inject(getRepositoryToken(entity));
