/**
 * Response shape for POST /projects/search.
 * Returns full project documents from the database (all fields).
 */
export class ProjectSearchResponseDto {
  projects!: Record<string, unknown>[];
}
