# sousarbarb.github.io

Personal webpage of Ricardo B. Sousa.

## Setup

### GitHub Repository

```sh
mkdir ~/sousarbarb_ws/src -p
cd ~/sousarbarb_ws/src
git clone git@github.com:sousarbarb/sousarbarb.github.io.git
```

### Zensical

```sh
pip install zensical
```

## Run

```sh
cd ~/sousarbarb_ws/src/sousarbarb.github.io/
zensical serve -a <localhost IP 127.0.0.1>:<PORT>
```

## Build

```sh
zensical build --clean --strict
```

The site is written to `site/`.
Pushing to `main` builds and publishes it to GitHub Pages through the workflow
in `.github/workflows/ci.yml`.
