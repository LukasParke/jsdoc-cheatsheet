import { jsdocData } from '@/data/jsdoc-data'
import { restoredJSDocData } from '@/data/restored-jsdoc-data'

// Lazy load data for better performance
export const loadSectionData = async (sectionId: string) => {
  return jsdocData[sectionId] || jsdocData.basic
}

// Preload critical data - use restored data for now
export const preloadCriticalData = async () => {
  return {
    ...jsdocData,
    ...restoredJSDocData
  }
}
