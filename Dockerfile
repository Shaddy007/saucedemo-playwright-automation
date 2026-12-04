# syntax=docker/dockerfile:1

# The build script overrides this default using package-lock.json.
ARG PLAYWRIGHT_VERSION=1.64.1

FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble

ARG PLAYWRIGHT_VERSION

LABEL org.opencontainers.image.title="SauceDemo E2E Automation"
LABEL org.opencontainers.image.description="Containerized Playwright and TypeScript regression framework"
LABEL org.opencontainers.image.version="1.5.0"

ENV CI=true
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
ENV HOME=/home/pwuser

WORKDIR /app

RUN chown pwuser:pwuser /app

COPY --chown=pwuser:pwuser package.json package-lock.json ./

USER pwuser

# Install locked application dependencies.
RUN npm ci --include=dev

# Prevent browser and Playwright package version mismatches.
RUN node -e "const expected = process.env.PLAYWRIGHT_VERSION; for (const name of ['@playwright/test', 'playwright', 'playwright-core']) { const actual = require(name + '/package.json').version; if (actual !== expected) throw new Error(name + ': expected ' + expected + ', received ' + actual); console.log(name + ': ' + actual); }"

COPY --chown=pwuser:pwuser . .

# Prepare writable runtime directories.
RUN mkdir -p \
    playwright/.auth \
    test-results \
    playwright-report \
    allure-results \
    allure-report

# Execute the complete containerized regression pipeline.
CMD ["node", "scripts/docker-regression.cjs", "execute"]
