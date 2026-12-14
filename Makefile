.PHONY: setup
setup:
	npm ci

.PHONY: clean
clean:
	rm -rf dist

.PHONY: build
build:
	npm run build

.PHONY: preview
preview:
	npm run preview

.PHONY: dev
dev:
	npm run dev
