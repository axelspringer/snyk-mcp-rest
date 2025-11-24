/**
 * MCP Tools Module
 * Exports all tool definitions and utilities
 */

export * from './types';
export * from './utils';
export * from './snyk-rest-get-issues';
export * from './snyk-rest-get-issue';
export * from './snyk-rest-get-repo-issues';
export * from './snyk-rest-find-projects';

// Re-export all tools as an array for convenience
import { getIssuesTool } from './snyk-rest-get-issues';
import { getIssueTool } from './snyk-rest-get-issue';
import { getRepoIssuesTool } from './snyk-rest-get-repo-issues';
import { findProjectsTool } from './snyk-rest-find-projects';

export const allTools = [
  getIssuesTool,
  getRepoIssuesTool,
  getIssueTool,
  findProjectsTool,
];
