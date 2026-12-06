# 910 Lakeview Ave

A GitHub Pages listing for the house at 910 Lakeview Ave, Polk City, Iowa.

## Add house details

There is no website admin dashboard. To update the listing, edit
[`property.json`](property.json), then open a pull request. After the change is
merged into `main`, GitHub Actions deploys the updated site.

The price, listing status, description, and contact fields remain blank until
provided. To complete the listing, gather:

- Asking price and whether it is listed, pending, or sold
- Bedroom and bathroom counts, interior square footage, lot size, and year built
- Property type, garage/parking, and notable updates or features
- A short description of the home and its neighborhood
- Exterior, interior, and outdoor photos
- Contact name and preferred phone number or email for inquiries

Enter the details in the matching fields in `property.json`:

- `status`, `price`, `propertyType`, `bedrooms`, `bathrooms`, `squareFeet`
- `finishedBasementSquareFeet`, for finished basement area included in total interior square footage
- `lotSize`, `yearBuilt`, `parking`
- `description`, `features`, `photos`
- `contactName`, `contactPhone`, `contactEmail`
- `assessment`, for county-assessed value history and its source link

Leave unknown fields blank until the information is confirmed. Put listing photos
in `images/` and add them to `photos` with a path and description, for example:

```json
{
  "src": "images/front-of-house.jpg",
  "alt": "Front exterior view of the house"
}
```

The front exterior photo is used for the page hero and link previews. When
replacing it, update `images/front-exterior.jpg` and the 1200 × 630
`images/social-preview.jpg` used by the Open Graph metadata in `index.html`.

The assessment section identifies county-assessed values separately from the
asking price.

The GitHub repository's Pages setting is separate from listing content. Set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions** once
so the deployment workflow can publish the site.

The site is plain HTML, CSS, and JavaScript with no build tools or dependencies.

## Deployment

The workflow in `.github/workflows/pages.yml` publishes the site to GitHub Pages
when changes are pushed to `main`, and can also be run manually.

Once enabled, the site will be available at
<https://enfcyco.github.io/polk-city/>.
