import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { SearchQueryDto } from './dto/search-query.dto';

/**
 * Project search API. Exposes POST /projects/search for natural language queries.
 */
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  /**
   * Accepts a natural language query, converts it to MongoDB filters via Gemini,
   * runs the query, and returns projects in a human-readable format.
   */
  @Post('search')
  @HttpCode(HttpStatus.OK)
  async search(@Body() dto: SearchQueryDto) {
    return this.projectService.searchByNaturalLanguage(dto.query);
  }
}
