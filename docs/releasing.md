# BareGrid UI deployment

Push to main or run the [Pages workflow](../.github/workflows/github_pages_publish.yml) manually. In Settings → Pages, choose GitHub Actions. The workflow builds [stable](https://brajesh31-dev.github.io/baregrid-ui/) and [next](https://brajesh31-dev.github.io/baregrid-ui/next/) from main until the first stable release is available. After that, stable follows the latest release and next follows main.

The Pages workflow does not publish to npm. Review the [release-it settings](../.release-it.json) before running a release.
