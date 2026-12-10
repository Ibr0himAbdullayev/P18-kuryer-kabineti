# Arxitektura: modulli monolit (taklif etilayotgan tizim)

```mermaid
flowchart TD
  UI["Veb-interfeys (React)"] <-->|HTTPS / JSON| API["Backend (Node.js): buyurtma, biriktirish, holat qoidalari, kuzatuv"]
  API <-->|SQL| DB[("PostgreSQL")]
```
