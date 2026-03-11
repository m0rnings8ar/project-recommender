import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './project.schema';
import { AiService } from '../ai/ai.service';
import type { ProjectSearchResponseDto } from './dto/project-response.dto';

@Injectable()
export class ProjectService {
  private readonly logger = new Logger(ProjectService.name);

  constructor(
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
    private readonly aiService: AiService,
  ) {}

  /**
   * Flow:
   * 1. Send natural language query to Gemini to get MongoDB filter JSON.
   * 2. Execute find with that filter (with a sensible limit).
   * 3. Return full project documents in the response.
   */
  async searchByNaturalLanguage(query: string): Promise<ProjectSearchResponseDto> {
    this.logger.debug(`[SEARCH] User query: "${query}"`);

    const filter = await this.aiService.queryToMongoFilter(query);
    this.logger.debug(`[SEARCH] MongoDB filter from Gemini: ${JSON.stringify(filter, null, 2)}`);

    const limit = 50;
    const docs = await this.projectModel
      .find(filter as Record<string, unknown>)
      .limit(limit)
      .lean()
      .exec();

    this.logger.debug(`[SEARCH] Documents found: ${docs.length}`);

    if (docs.length === 0) {
      this.logger.warn(
        `[SEARCH] No projects matched. Filter may not match your collection schema. ` +
          `Check that field names (e.g. location.cityName, summary.maxPrice) exist in projectRecommender collection.`,
      );
    }

    return { projects: docs as unknown as Record<string, unknown>[] };
  }
}
