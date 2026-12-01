import type { TestInfo } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

// ======================================================
// FEATURE MAPPING
// ======================================================

const featureMap: Readonly<Record<string, string>> = {
  AUTH: 'Authentication',
  INV: 'Inventory and Sorting',
  PD: 'Product Details',
  CART: 'Shopping Cart',
  CI: 'Checkout Information',
  CO: 'Checkout Overview and Completion',
  MENU: 'Menu and Navigation',
  DEF: 'Known Defect Detection',
};

// ======================================================
// SEVERITY MAPPING
// ======================================================

const criticalScenarios = new Set([
  'AUTH-001',
  'CO-006',
]);

const normalScenarios = new Set([
  'AUTH-008',
  'INV-003',
  'MENU-001',
  'MENU-003',
]);

// ======================================================
// DEFECT MAPPING
// ======================================================

const defectMap: Readonly<Record<string, string>> = {
  'DEF-001': 'BUG-001',
  'DEF-002': 'BUG-002',
};

const bugReportBaseUrl =
  'https://github.com/Shaddy007/' +
  'saucedemo-playwright-automation/' +
  'blob/main/docs/bug-reports/';

// ======================================================
// SEVERITY RESOLUTION
// ======================================================

function getSeverity(scenarioId: string): Severity {
  if (criticalScenarios.has(scenarioId)) {
    return Severity.BLOCKER;
  }

  if (normalScenarios.has(scenarioId)) {
    return Severity.NORMAL;
  }

  return Severity.CRITICAL;
}

// ======================================================
// ALLURE METADATA
// ======================================================

export async function applyAllureMetadata(
  testInfo: TestInfo
): Promise<void> {
  const projectName = testInfo.project.name;

  await allure.label('browserProject', projectName);

  // Apply metadata to authentication setup.
  if (projectName === 'setup') {
    await allure.feature('Framework Setup');
    await allure.story('Authentication Storage State');
    await allure.severity(Severity.CRITICAL);
    await allure.tag('setup');

    return;
  }

  // Extract the existing business scenario identifier.
  const match = testInfo.title.match(
    /\b(AUTH|INV|PD|CART|CI|CO|MENU|DEF)-\d{3}\b/
  );

  // Handle tests without a recognized scenario identifier.
  if (!match) {
    await allure.feature('Unclassified');
    await allure.severity(Severity.NORMAL);

    return;
  }

  const scenarioId = match[0];
  const prefix = match[1];

  // Remove the scenario identifier and tags from the story.
  const scenarioName = testInfo.title
    .replace(scenarioId, '')
    .replace(/^\s*\|\s*/, '')
    .replace(/@\S+/g, '')
    .trim();

  // Apply business feature metadata.
  await allure.feature(
    featureMap[prefix] ?? 'Unclassified'
  );

  await allure.story(scenarioName);

  await allure.label('scenarioId', scenarioId);

  await allure.severity(getSeverity(scenarioId));

  // Apply additional metadata to known defect scenarios.
  const bugId = defectMap[scenarioId];

  if (bugId) {
    await allure.tag('known-defect');

    await allure.label('bugId', bugId);

    await allure.issue(
      `${bugReportBaseUrl}${bugId}.md`,
      bugId
    );

    await allure.description(
      `Known application defect tracked as ${bugId}. ` +
      'The test retains the correct business assertion. ' +
      'A successful expected-failure outcome does not ' +
      'mean the defective application behavior is correct.'
    );
  }
}
