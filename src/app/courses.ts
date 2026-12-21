import { useSyncExternalStore } from 'react';
import { allCourses, subscribeCourses } from '../data/courseImport';

/** Reactive catalog that includes imported course documents. */
export function useCourses() {
  return useSyncExternalStore(subscribeCourses, allCourses, allCourses);
}
