# CI-Vorschlag: Browser-Tests schneller (trägt ein Mensch ein)

In der CI-Datei den Job `e2e` durch diesen Block ersetzen:

```yaml
  # Browser-Tests in 8 Teilen parallel, im fertigen Playwright-Image (Chromium und Systempakete schon drin).
  # Image-Version und npm-Version von playwright müssen gleich sein.
  e2e:
    needs: changes
    if: needs.changes.outputs.e2e == 'true'
    runs-on: ubuntu-latest
    container: mcr.microsoft.com/playwright:v1.65.1-noble
    strategy:
      fail-fast: false
      matrix: { shard: [1, 2, 3, 4, 5, 6, 7, 8] }
    steps:
      # docs/ ist über 300 MB groß: nur laden, was die Browser-Tests lesen
      - uses: actions/checkout@v4
        with:
          sparse-checkout: |
            src
            tests
            assets
            scripts
            docs/design/prototypen
            docs/design/export/wiese
            docs/design/export/eiswelt
      - run: npm install --no-save playwright@1.65.1
      - run: node --test --test-shard=${{ matrix.shard }}/8 tests/e2e/*.test.mjs
```

- Erwartung (ungemessen): Lauf etwa 3 statt 4,5 Minuten.
- Liest ein neuer Browser-Test weitere Ordner unter `docs/`, gehören sie in die Liste.
- Die anderen Jobs bleiben, die Unit-Tests lesen mehr aus `docs/`.
