# Documentation guide

## Purpose

This directory is the repository-level entry point for technical documentation. Project-specific operational detail stays close to the code it describes:

```mermaid
flowchart LR
  root[README.md\nportfolio and navigation]
  root --> shop[e-comerce/README.md\napplication overview]
  shop --> backend[backend/README.md\nAPI and server]
  shop --> frontend[frontend/README.md\nclient]
  shop --> template[template/README.md\nstatic mock-up]
  shop --> uploads[uploads/README.md\nfile storage]
  root --> ott[ott/readme.md\nprototype guide]
  root --> tourism[tourism-site-master/README.md\nsite guide]
```

## Documentation contract

- Describe present behavior from tracked source and declared dependencies.
- Use “planned”, “not implemented”, or “not connected” for anything absent from the checkout.
- Keep exact environment-variable spelling when documenting code. For example, the marketplace Mailgun domain key is currently read as `MAILGUN_DOMIAN` in code.
- Do not publish secrets, production URLs, customer data, or real uploaded files.
- When a route, schema, state slice, or component is changed, update the closest README in the same change.

## Boundaries

| Topic | Source of truth |
| --- | --- |
| Marketplace API paths, authorization checks, MongoDB schemas, Socket.IO events | [`e-comerce/backend/`](../e-comerce/backend/) |
| Marketplace browser routes, Redux state, storage, client-side integrations | [`e-comerce/frontend/`](../e-comerce/frontend/) |
| OTT rendered entry point and available UI components | [`ott/src/`](../ott/src/) |
| Tourism routes, static package catalogue, forms, and components | [`tourism-site-master/src/`](../tourism-site-master/src/) |
| Scripts and dependency versions | Each project's `package.json` |

## What is intentionally absent

This repository does not currently contain a shared CI configuration, deployment configuration for every application, a root package workspace, generated API schema, or a repository-wide licence. Those omissions are documented rather than inferred.
