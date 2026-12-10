install:
	npm ci

lint:
	npx eslint .

test:
	npm run test

test-coverage:
	npx vitest run --coverage
