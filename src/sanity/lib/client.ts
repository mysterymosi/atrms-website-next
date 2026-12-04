import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Read from the live API, not the Sanity CDN. Next.js already caches every
  // result, and the CDN can lag behind a webhook; a stale CDN response would
  // be re-cached for up to an hour (e.g. a deleted post reappearing).
  useCdn: false,
  perspective: 'published',
})
