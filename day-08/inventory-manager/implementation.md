
# Day 8 – Inventory Manager CI Pipeline

## Objective
Automate code quality checks and testing using GitHub Actions.

## Inventory Logic
- Check whether product stock is below its threshold.
- Identify the supplier for replenishment.
- Calculate the suggested order quantity as threshold minus current stock.

## CI Pipeline
The GitHub Actions workflow runs on push and pull requests.

It performs:
1. Dependency installation using npm ci.
2. ESLint checks using npm run lint.
3. Automated tests using npm test.

## Edge Case
If stock is exactly equal to the threshold, no replenishment alert is generated.

Example: Stock = 5, Threshold = 5.
Result: No alert and suggested order = 0.

## Failure Scenario
A deliberately incorrect test expectation (10 instead of 2) caused one test to fail.

This demonstrates that CI detects incorrect changes and reports a failed check.

## Blocking Bad Changes
A failed workflow marks the GitHub Actions check as failed. Requiring this check through GitHub branch protection prevents merging changes that fail CI.
