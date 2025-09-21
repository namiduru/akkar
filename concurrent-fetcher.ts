interface FetchResult<T = any> {
  url: string;
  data?: T;
  error?: Error;
  status: "success" | "error";
}

interface FetchOptions {
  maxConcurrency: number;
  timeout?: number;
  headers?: Record<string, string>;
}

async function fetchUrlsConcurrently<T = any>(
  urls: string[],
  options: FetchOptions
): Promise<FetchResult<T>[]> {
  const { maxConcurrency, timeout = 10000, headers = {} } = options;
  const results: FetchResult<T>[] = new Array(urls.length);
  const activeRequests = new Set<Promise<void>>();
  let currentIndex = 0;

  const fetchUrl = async (url: string, index: number): Promise<void> => {
    try {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), timeout);

      console.log(`Starting request ${index + 1}: ${url}`);

      const response = await fetch(url, {
        signal: controller.signal,
        headers: { "Content-Type": "application/json", ...headers },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      // Add a small delay to make concurrency visible
      // await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log(`Completed request ${index + 1}: ${url}`);
      results[index] = { url, data, status: "success" as const };
    } catch (error) {
      console.log(`Failed request ${index + 1}: ${url}`);
      results[index] = {
        url,
        error: error instanceof Error ? error : new Error(String(error)),
        status: "error" as const,
      };
    }
  };

  const startNextRequest = (): Promise<void> | null => {
    if (currentIndex >= urls.length) return null;

    const index = currentIndex++;
    const promise = fetchUrl(urls[index], index).then(() => {
      activeRequests.delete(promise);
    });

    activeRequests.add(promise);
    return promise;
  };

  while (currentIndex < urls.length || activeRequests.size > 0) {
    while (activeRequests.size < maxConcurrency && currentIndex < urls.length) {
      startNextRequest();
    }

    if (activeRequests.size > 0) {
      await Promise.race(activeRequests);
    }
  }

  return results;
}

export { fetchUrlsConcurrently, FetchResult, FetchOptions };

export async function runExample() {
  const exampleUrls = [
    "https://jsonplaceholder.typicode.com/posts/1",
    "https://jsonplaceholder.typicode.com/posts/2",
    "https://jsonplaceholder.typicode.com/posts/3",
    "https://jsonplaceholder.typicode.com/posts/4",
    "https://jsonplaceholder.typicode.com/posts/5",
  ];

  try {
    console.log("Fetching with concurrency limit of 2...");
    const results = await fetchUrlsConcurrently(exampleUrls, {
      maxConcurrency: 2,
    });

    console.log("Results:");
    results.forEach((result, index) => {
      if (result.status === "success") {
        console.log(
          `${index + 1}. ${result.url}: Success - ${
            result.data?.title || "No title"
          }`
        );
      } else {
        console.log(
          `${index + 1}. ${result.url}: Error - ${result.error?.message}`
        );
      }
    });
  } catch (error) {
    console.error("Example error:", error);
  }
}
