/**
 * @file This file sets up the API route handler for Auth0 authentication.
 * It uses the `handleAuth` function from the Next.js Auth0 SDK to automatically
 * create and manage authentication endpoints.
 */

import { handleAuth } from '@auth0/nextjs-auth0/edge';

export const GET = handleAuth();