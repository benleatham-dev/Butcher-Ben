-- The recipe store. Recipes are print only and never shown on the website.
-- Shopify is only read: product and customer IDs here are Shopify's, nothing is written back.

-- Every recipe, one row each. Only status 'Approved' can ever print.
CREATE TABLE recipes (
  id            TEXT PRIMARY KEY,
  product_id    TEXT NOT NULL,              -- the cut, e.g. gid://shopify/Product/15529566666884 (Diced Beef)
  product_title TEXT NOT NULL,
  title         TEXT NOT NULL,              -- the dish, copied from the card for lists and duplicate checks
  card          TEXT NOT NULL,              -- the card as JSON, exactly as the template draws it
  status        TEXT NOT NULL CHECK (status IN ('Draft', 'Approved', 'Binned')),
  written_by    TEXT NOT NULL,              -- a model name, or a person
  sources       TEXT NOT NULL DEFAULT '[]', -- JSON list of links the writer used
  cost_usd      REAL NOT NULL DEFAULT 0,    -- what writing it cost
  created_at    TEXT NOT NULL,
  approved_by   TEXT,
  approved_at   TEXT,
  binned_by     TEXT,
  binned_at     TEXT,
  card_pdf_key  TEXT                        -- where the drawn card is kept, set when approved
);
CREATE INDEX recipes_by_product ON recipes (product_id, status);

-- Which recipes each customer has been sent. A recipe counts as sent once its sheet has printed.
CREATE TABLE sent (
  customer_id TEXT NOT NULL,
  recipe_id   TEXT NOT NULL REFERENCES recipes (id),
  order_id    TEXT NOT NULL,
  order_name  TEXT,
  printed_at  TEXT NOT NULL,
  PRIMARY KEY (customer_id, recipe_id, order_id)
);
CREATE INDEX sent_by_customer ON sent (customer_id, printed_at);

-- Every attempt to write a recipe: why, what it cost, what came of it.
-- The monthly spending stop is counted from this table.
CREATE TABLE writing_log (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  at           TEXT NOT NULL,
  product_id   TEXT NOT NULL,
  reason       TEXT NOT NULL,               -- 'repeat printed' or 'asked by a person'
  order_id     TEXT,
  customer_id  TEXT,
  requested_by TEXT,
  model        TEXT NOT NULL,
  cost_usd     REAL NOT NULL DEFAULT 0,
  result       TEXT NOT NULL,               -- 'draft saved', or why it failed
  recipe_id    TEXT
);
CREATE INDEX writing_log_by_time ON writing_log (at);
