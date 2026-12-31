import { APIRequestContext } from '@playwright/test';

export class HttpApi {
  constructor(private request: APIRequestContext) {}

  async patchResource(url: string, payload: Record<string, unknown>) {
    const response = await this.request.patch(url, { data: payload });
    const body = await response.json();
    return { response, body };
  }

  async getWithQueryParams(url: string, params: Record<string, string>) {
    const response = await this.request.get(url, { params });
    const body = await response.json();
    return { response, body };
  }

  async getWithHeaders(url: string, headers: Record<string, string>) {
    const response = await this.request.get(url, { headers });
    const body = await response.json();
    return { response, body };
  }
}
