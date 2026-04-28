import { useState, useEffect, useMemo, useCallback, useRef } from 'react';

/**
 * Custom hook for debouncing a value
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Custom hook for debouncing a callback function
 * @param callback - The function to debounce
 * @param delay - The delay in milliseconds
 * @returns The debounced callback
 */
export function useDebouncedCallback<T extends (...args: Parameters<T>) => ReturnType<T>>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
}

/**
 * Custom hook for memoized filtering of large arrays
 * @param items - Array of items to filter
 * @param filterFn - Filter function
 * @param deps - Dependencies array
 * @returns Filtered items
 */
export function useFilteredMemo<T>(
  items: T[],
  filterFn: (item: T) => boolean,
  deps: React.DependencyList
): T[] {
  return useMemo(() => items.filter(filterFn), [items, filterFn, ...deps]);
}

/**
 * Custom hook for pagination of large datasets
 * @param items - Array of items
 * @param page - Current page number (1-based)
 * @param pageSize - Number of items per page
 * @returns Paginated items
 */
export function usePagination<T>(items: T[], page: number, pageSize: number): T[] {
  return useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return items.slice(start, end);
  }, [items, page, pageSize]);
}

/**
 * Custom hook for throttling a callback
 * @param callback - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled callback
 */
export function useThrottle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  callback: T,
  limit: number
): (...args: Parameters<T>) => void {
  const inThrottle = useRef(false);

  return useCallback(
    (...args: Parameters<T>) => {
      if (!inThrottle.current) {
        callback(...args);
        inThrottle.current = true;
        setTimeout(() => {
          inThrottle.current = false;
        }, limit);
      }
    },
    [callback, limit]
  );
}

/**
 * Custom hook for measuring render performance (development only)
 * @param componentName - Name of the component being measured
 */
export function useRenderPerformance(componentName: string): void {
  const renderStart = useRef(performance.now());

  useEffect(() => {
    const renderTime = performance.now() - renderStart.current;
    if (renderTime > 16) { // More than 1 frame (60fps)
      console.warn(`${componentName} took ${renderTime.toFixed(2)}ms to render`);
    }
    renderStart.current = performance.now();
  });
}

/**
 * Custom hook for intersection observer (lazy loading)
 * @param options - IntersectionObserver options
 * @returns Ref callback and isIntersecting state
 */
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
): [(node: HTMLElement | null) => void, boolean] {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setRef = useCallback((node: HTMLElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (node) {
      observerRef.current = new IntersectionObserver(([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      }, options);
      observerRef.current.observe(node);
    }
  }, [options]);

  return [setRef, isIntersecting];
}
