# node-port-compose

Minimal **Express** server plus a **`docker-compose.yml`** that maps
`ports: "6000:6000"`.

## Expected on deploy
**Port inference → `port=6000` via the `docker-compose.yml` `ports:` entry.**
No `EXPOSE`, no `.env`. The compose `ports` mapping sits above the source regex
in the inference chain and supplies 6000. The app binds the same port at
runtime (`process.env.PORT || 6000`). Should deploy and serve on 6000.

## Run
```bash
npm install
npm start
```
