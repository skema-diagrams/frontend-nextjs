/**
 * Example ERD DSL templates offered as one-click starting points in the editor.
 *
 * @module templates
 */

export type ERDTemplate = {
  id: string;
  label: string;
  dsl: string;
};

export const erdTemplates: ERDTemplate[] = [
  {
    id: "ecommerce",
    label: "E-commerce",
    dsl: `title E-commerce Store
notation crows-feet

customers [icon: user, color: blue] {
  id uuid pk
  email text uq
  name text
  created_at timestamp
}

addresses {
  id uuid pk
  customer_id uuid fk
  street text
  city text
  country text
}

products [color: green] {
  id uuid pk
  sku text uq
  name text
  price decimal
  stock int
}

orders [color: orange] {
  id uuid pk
  customer_id uuid fk
  address_id uuid fk
  status text
  placed_at timestamp
}

order_items {
  id uuid pk
  order_id uuid fk
  product_id uuid fk
  quantity int
  unit_price decimal
}

payments [color: purple] {
  id uuid pk
  order_id uuid fk
  amount decimal
  provider text
}

customers.id < addresses.customer_id
customers.id < orders.customer_id
addresses.id < orders.address_id
orders.id < order_items.order_id
products.id < order_items.product_id
orders.id - payments.order_id
`,
  },
  {
    id: "blog",
    label: "Blog",
    dsl: `title Blog Platform
notation crows-feet

users [icon: user, color: blue] {
  id uuid pk
  username text uq
  email text uq
  bio text
}

posts [color: green] {
  id uuid pk
  author_id uuid fk
  category_id uuid fk
  title text
  slug text uq
  body text
  published_at timestamp
}

comments {
  id uuid pk
  post_id uuid fk
  user_id uuid fk
  content text
  created_at timestamp
}

categories [color: orange] {
  id uuid pk
  name text uq
}

tags [color: purple] {
  id uuid pk
  name text uq
}

users.id < posts.author_id
posts.id < comments.post_id
users.id < comments.user_id
categories.id < posts.category_id
posts.id <> tags.id
`,
  },
  {
    id: "saas",
    label: "SaaS",
    dsl: `title SaaS Multi-tenant App
notation crows-feet

organizations [color: blue] {
  id uuid pk
  name text
  plan_id uuid fk
  created_at timestamp
}

users [icon: user] {
  id uuid pk
  email text uq
  name text
}

memberships {
  id uuid pk
  organization_id uuid fk
  user_id uuid fk
  role text
}

plans [color: green] {
  id uuid pk
  name text uq
  monthly_price decimal
}

subscriptions [color: orange] {
  id uuid pk
  organization_id uuid fk
  plan_id uuid fk
  status text
  renews_at timestamp
}

invoices [color: purple] {
  id uuid pk
  subscription_id uuid fk
  amount decimal
  paid_at timestamp
}

api_keys {
  id uuid pk
  organization_id uuid fk
  key_hash text uq
  last_used_at timestamp
}

organizations.id < memberships.organization_id
users.id < memberships.user_id
plans.id < organizations.plan_id
organizations.id < subscriptions.organization_id
plans.id < subscriptions.plan_id
subscriptions.id < invoices.subscription_id
organizations.id < api_keys.organization_id
`,
  },
];
