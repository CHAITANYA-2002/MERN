# E-commerce upload storage

`uploads/` is the local destination configured by [`../backend/routers/uploadRouter.js`](../backend/routers/uploadRouter.js). An authenticated `POST /api/uploads` request with a multipart field named `image` is written here using a timestamp plus the `.jpg` extension. The Express server exposes this directory at `/uploads`.

```mermaid
flowchart LR
  editor[Authenticated product editor] -->|multipart image| api[POST /api/uploads]
  api --> disk[uploads/<timestamp>.jpg]
  disk --> static[GET /uploads/<file>]
```

The parent `.gitignore` excludes `uploads/*.jpg`; the tracked `file.txt` keeps the directory present. This is local process storage, not durable cloud storage. Do not commit customer uploads or credentials to this folder.
