# URGEZA Shopify Admin bootstrap

These files prepare the Shopify Admin side that the theme expects: product metafields, MVP products, automated collections, and the three content pages.

I could not run these mutations from this workspace because the Shopify CLI has no stored Admin authentication for `urgeza.myshopify.com`.

Run once:

```powershell
shopify store auth --store urgeza.myshopify.com --scopes read_products,write_products,read_content,write_content
```

Then run:

```powershell
shopify store execute --store urgeza.myshopify.com --query-file shopify-admin/metafield-definitions.graphql --allow-mutations --json
shopify store execute --store urgeza.myshopify.com --query-file shopify-admin/collections.graphql --allow-mutations --json
shopify store execute --store urgeza.myshopify.com --query-file shopify-admin/products.graphql --allow-mutations --json
shopify store execute --store urgeza.myshopify.com --query-file shopify-admin/pages.graphql --allow-mutations --json
```

Notes:

- Product images still need to be attached in Admin after product creation. The theme currently uses local fallback assets until products have media.
- Products may need to be published to the Online Store sales channel after creation.
- If a metafield, collection, product, or page already exists, Shopify will return a user error. In that case, keep the existing object and only update missing fields in Admin.
