import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

/**
 * DTO for POST /projects/search request body.
 * Validates that query is a non-empty string.
 */
export class SearchQueryDto {
  @IsString()
  @IsNotEmpty({ message: 'query must not be empty' })
  @MaxLength(1000, { message: 'query must be at most 1000 characters' })
  query!: string;
}
