# Chenglin Wu — Personal Website

A static academic homepage ready for GitHub Pages. No build step or dependencies are required.

## Local preview

Run this command in the project directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Publish with GitHub Pages

1. The site source is hosted in the public repository [`chenglin-wu/github.io`](https://github.com/chenglin-wu/github.io).
2. Push updates to its `main` branch with `git push origin main`.
3. Open the repository's **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then choose `main` and `/ (root)`. Save the settings.
4. Once deployment finishes, visit `https://chenglin-wu.github.io/github.io/`.

For a root-level address (`https://chenglin-wu.github.io/`), rename the repository to `chenglin-wu.github.io` in its settings and verify the Pages configuration again.

## Edit the site

- `index.html` contains the English copy, links, avatar, and page structure.
- `styles.css` contains the layout and responsive styles.
- `script.js` updates the copyright year.

The site highlights Chenglin Wu's PhD studies at Xiamen University, research in Audio Agents, audio reasoning, and spatial large language models, the StrixAE project, and a public contact email. The StrixAE citation is linked to [arXiv:2609.03414](https://arxiv.org/abs/2609.03414).
