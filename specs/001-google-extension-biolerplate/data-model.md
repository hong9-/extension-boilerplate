# data-model.md

No complex data model required for this boilerplate. Example entities for future extensions:

- Entity: Settings
  - fields: id:string, key:string, value:json, updatedAt:ISO8601
  - storage: chrome.storage.local

- Entity: Snippet
  - fields: id:string, title:string, content:string, createdAt:ISO8601
