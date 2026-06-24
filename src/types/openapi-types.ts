/**
 * Minimal OpenAPI 3.0 typings used by src/openapi.ts.
 *
 * A tiny, permissive subset is enough to author and type-check the document
 * without pulling in the full `openapi-types` package. If the spec grows,
 * swap this for `import type { OpenAPIV3 } from "openapi-types"`.
 */

export namespace OpenAPIV3 {
  export interface ReferenceObject {
    $ref: string;
  }

  export interface SchemaObject {
    type?: "string" | "number" | "integer" | "boolean" | "object" | "array";
    description?: string;
    format?: string;
    enum?: unknown[];
    default?: unknown;
    example?: unknown;
    minimum?: number;
    maximum?: number;
    minItems?: number;
    required?: string[];
    properties?: Record<string, SchemaObject | ReferenceObject>;
    items?: SchemaObject | ReferenceObject;
    allOf?: (SchemaObject | ReferenceObject)[];
    oneOf?: (SchemaObject | ReferenceObject)[];
    anyOf?: (SchemaObject | ReferenceObject)[];
    discriminator?: { propertyName: string; mapping?: Record<string, string> };
  }

  export interface MediaTypeObject {
    schema?: SchemaObject | ReferenceObject;
    examples?: Record<string, { summary?: string; value: unknown }>;
    example?: unknown;
  }

  export interface ResponseObject {
    description: string;
    content?: Record<string, MediaTypeObject>;
  }

  export interface RequestBodyObject {
    required?: boolean;
    content: Record<string, MediaTypeObject>;
  }

  export interface OperationObject {
    tags?: string[];
    summary?: string;
    description?: string;
    requestBody?: RequestBodyObject;
    responses: Record<string, ResponseObject>;
  }

  export interface PathItemObject {
    get?: OperationObject;
    post?: OperationObject;
    put?: OperationObject;
    delete?: OperationObject;
  }

  export interface Document {
    openapi: string;
    info: { title: string; version: string; description?: string };
    servers?: { url: string; description?: string }[];
    tags?: { name: string; description?: string }[];
    paths: Record<string, PathItemObject>;
    components?: {
      schemas?: Record<string, SchemaObject | ReferenceObject>;
    };
  }
}
