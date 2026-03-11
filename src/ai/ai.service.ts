import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError } from 'axios';

/**
 * Default Gemini model. Use model ID only (no "models/" prefix).
 * Available: gemini-2.5-flash, gemini-2.5-pro, gemini-2.0-flash
 */
const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

/** System prompt that instructs Gemini to return only valid MongoDB filter JSON. Aligned with project schema. */
const MONGODB_FILTER_PROMPT = `You are a backend service that converts natural language into MongoDB query filters for real estate projects.

Return ONLY valid JSON. No markdown, no code fences, no explanation.

Allowed filter fields (use dot notation for nested):
- location: location.cityName, location.localityName, location.localityId, location.cityId, location.stateName, location.microMarketName
- name: project name
- summary: summary.display (object; price may be in nested fields), summary.categories (object)
- Price: if present use summary.display or summary.minPrice/summary.maxPrice with $lte/$gte; "under X crore" -> convert to number (e.g. 2 crore = 20000000)
- Amenities: constructionStage.amenities (array; use $in or $elemMatch with $regex for text like "swimming pool"), questionnaire.tuples (array; search within tuple content via $elemMatch/$regex)
- configSummary: configSummary.bedrooms (array), configSummary.propertyTypes (array)
- builderInfo.name, builderInfo.shortLabel
- rera.registrationStatus, rera.registrationNumber
- areaDetails.totalArea, floorInfo.floorCount, floorCount.min, floorCount.max
- statusModified.workflow, constructionStage.constructionStatus, constructionStage.completionDate
- newLaunchInfo.visibility, premiumInfo.visibility

For location use $regex with $options: "i". For amenities in constructionStage.amenities use {"constructionStage.amenities": {"$regex": "swimming pool", "$options": "i"}} or $in for exact match.

Example:
User Query: projects in gurgaon under 2cr with swimming pool
Output:
{"location.cityName": {"$regex": "Gurgaon", "$options": "i"}, "summary.maxPrice": {"$lte": 20000000}, "constructionStage.amenities": {"$regex": "swimming pool", "$options": "i"}}

User Query: rooftop and swimming pool in Gurgaon under 2 crore
Output:
{"location.cityName": {"$regex": "Gurgaon", "$options": "i"}, "summary.maxPrice": {"$lte": 20000000}, "$and": [{"constructionStage.amenities": {"$regex": "rooftop", "$options": "i"}}, {"constructionStage.amenities": {"$regex": "swimming pool", "$options": "i"}}]}

Return only the JSON object.`;

export interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(private readonly config: ConfigService) {
    this.apiKey = this.config.getOrThrow<string>('GEMINI_API_KEY');
    const model =
      this.config.get<string>('GEMINI_MODEL') ?? DEFAULT_GEMINI_MODEL;
    this.baseUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  }

  /**
   * Sends the user's natural language query to Gemini and returns parsed MongoDB filter object.
   * @param userQuery - Natural language search query (e.g. "projects in Gurgaon under 2cr with swimming pool")
   * @returns MongoDB filter object to use with Model.find(filter)
   * @throws Error if API fails or response is not valid JSON
   */
  async queryToMongoFilter(userQuery: string): Promise<Record<string, unknown>> {
    const prompt = `${MONGODB_FILTER_PROMPT}\n\nUser Query:\n${userQuery}\n\nOutput:`;

    const url = `${this.baseUrl}?key=${encodeURIComponent(this.apiKey)}`;

    let response: { data: GeminiGenerateResponse };
    try {
      response = await axios.post<GeminiGenerateResponse>(
        url,
        {
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 1024,
            responseMimeType: 'application/json',
          },
        },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 15000,
        },
      );
    } catch (err) {
      const axiosError = err as AxiosError<{ error?: { message?: string } }>;
      const message =
        axiosError.response?.data?.error?.message ??
        axiosError.message ??
        'Gemini API request failed';
      throw new ServiceUnavailableException(`Gemini API error: ${message}`);
    }

    const text = this.extractTextFromResponse(response.data);
    if (!text || !text.trim()) {
      throw new BadRequestException('Gemini returned empty response');
    }

    this.logger.debug(`[GEMINI] Raw response text: ${text.substring(0, 500)}${text.length > 500 ? '...' : ''}`);

    const filter = this.parseJsonFilter(text);
    this.logger.debug(`[GEMINI] Parsed filter keys: ${Object.keys(filter).join(', ')}`);
    return filter;
  }

  /**
   * Extracts the generated text from Gemini API response structure.
   */
  private extractTextFromResponse(data: GeminiGenerateResponse): string {
    const parts =
      data.candidates?.[0]?.content?.parts ?? [];
    const textPart = parts.find((p) => p.text);
    return textPart?.text ?? '';
  }

  /**
   * Parses the model output as JSON. Strips markdown code blocks if present.
   */
  private parseJsonFilter(raw: string): Record<string, unknown> {
    let cleaned = raw.trim();
    const codeBlockMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      cleaned = codeBlockMatch[1].trim();
    }
    try {
      const parsed = JSON.parse(cleaned) as unknown;
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // fallback: try to find first { ... } in string
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}') + 1;
      if (start !== -1 && end > start) {
        try {
          const parsed = JSON.parse(cleaned.slice(start, end)) as unknown;
          if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
            return parsed as Record<string, unknown>;
          }
        } catch {
          // ignore
        }
      }
    }
    throw new BadRequestException(
      'Gemini response could not be parsed as MongoDB filter JSON',
    );
  }
}
