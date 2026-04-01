import { api } from '@/lib/api';
import { PerformanceClient } from './PerformanceClient';
import type { PerformanceMetrics } from '@/lib/types';

export const revalidate = 30;

export default async function PerformancePage() {
  let perf: PerformanceMetrics | null = null;
  try {
    perf = await api.getPerformance();
  } catch {
    // API not available
  }

  return <PerformanceClient perf={perf} />;
}
