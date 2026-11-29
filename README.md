# Portfolio website

## Publish on GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static portfolio when changes are pushed to `main`.

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to complete.
5. Open the published URL shown under **Settings → Pages**.

The deployed site includes the portfolio, its existing project and certificate files, and content listed in `data.json`.

## Important hosting limitation

GitHub Pages only hosts static files. The admin upload dashboard and Node.js API are not deployed by this workflow, so uploads cannot be made or saved through the website on GitHub Pages. To manage uploads online, deploy the Node.js app to a host that supports persistent storage.

## Run the admin CMS locally

```powershell
npm.cmd install
$env:ADMIN_PASSWORD="choose-a-strong-password"
npm.cmd start
```

Open `http://localhost:3000/admin.html` to manage content locally. Uploaded files are stored in `assets/uploads/`, and records are saved in `data.json`.
