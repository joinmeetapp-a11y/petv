/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as bundles from "../bundles.js";
import type * as grok from "../grok.js";
import type * as http from "../http.js";
import type * as media from "../media.js";
import type * as openai from "../openai.js";
import type * as paddle from "../paddle.js";
import type * as polar from "../polar.js";
import type * as posts from "../posts.js";
import type * as products from "../products.js";
import type * as reviews from "../reviews.js";
import type * as userFunctions from "../userFunctions.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  bundles: typeof bundles;
  grok: typeof grok;
  http: typeof http;
  media: typeof media;
  openai: typeof openai;
  paddle: typeof paddle;
  polar: typeof polar;
  posts: typeof posts;
  products: typeof products;
  reviews: typeof reviews;
  userFunctions: typeof userFunctions;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
