/** Add fonts into your Next.js project:

import { Inter } from 'next/font/google'

inter({
  subsets: ['latin'],
  display: 'swap',
})

To read more about using these font, please visit the Next.js documentation:
- App Directory: https://nextjs.org/docs/app/building-your-application/optimizing/fonts
- Pages Directory: https://nextjs.org/docs/pages/building-your-application/optimizing/fonts
**/
export function NoImagesFound({ query }: { query: string }) {
  // Not upstream's: with no query, nothing found means nothing is indexed yet
  // — a fresh database before the deploy's indexing pass, or a bucket emptied.
  if (!query) {
    return (
      <div className="flex flex-col items-center justify-start p-16 h-[50vh]">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
            The index is empty
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No image has been indexed yet. Every deploy indexes the images in
            this site&apos;s bucket (POST /api/index); add your own to it and
            run that again.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-start p-16 h-[50vh]">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
          No images found
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          There were no results (semantic or direct) found for the query &apos;
          {query}&apos;.
        </p>
      </div>
    </div>
  );
}
