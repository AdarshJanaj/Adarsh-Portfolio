# Portfolio CMS

The existing portfolio design is preserved. A Node.js server now provides persistent project and certificate uploads.

## Run locally

```powershell
npm install
$env:ADMIN_PASSWORD="choose-a-strong-password"
npm start
```

Open `http://localhost:3000` for the website and `http://localhost:3000/admin.html` for the dashboard.

The default username is `admin`. If `ADMIN_PASSWORD` is not set, the temporary password is `admin123`; always set a secure password.

## How content is saved

- Uploaded files are stored in `assets/uploads/`.
- Project and certificate records are stored in `data.json`.
- These files must be included in the deployed server and use persistent disk storage.

GitHub Pages and other static-only hosting cannot run the upload API or store new files permanently. Deploy this project to a Node hosting service such as Render, Railway, or a VPS. Set `ADMIN_PASSWORD` in the host environment and use a persistent disk mounted at the project directory.
