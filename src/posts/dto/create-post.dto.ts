import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  MinLength,
} from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty({ message: 'El título es requerido' })
  @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
  title!: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción es requerida' })
  @MinLength(10, {
    message: 'La descripción debe tener al menos 10 caracteres',
  })
  description!: string;

  @IsString()
  @IsNotEmpty({ message: 'El autor es requerido' })
  author!: string;

  @IsOptional()
  @IsEnum(['active', 'inactive'], {
    message: 'Estado debe ser active o inactive',
  })
  status?: string;
}
