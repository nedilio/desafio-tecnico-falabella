import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class FindAllTasksDto {
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    if (value === 'true') {
      return true;
    }

    if (value === 'false') {
      return false;
    }

    return typeof value === 'string' ? value : undefined;
  })
  @IsBoolean()
  isCompleted?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  search?: string;
}
