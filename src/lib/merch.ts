// Products sold at merchprojectcl.cl. Photos: public/images/merch/<id>.webp
export type MerchKind = "tee" | "hoodie" | "shorts" | "cd";

export type Product = {
  id: string;
  kind: MerchKind;
  name: string;
  price: string; // CLP, as shown in the store
  slug: string; // Path in the store
};

// While false, /merch shows a "coming soon" message instead of the products.
// Check names and prices against the store before turning it on.
export const merchAvailable: boolean = false;

export const storeUrl = "https://www.merchprojectcl.cl";
export const storeCatalogUrl = `${storeUrl}/catalogo/the-antarctica-project`;

export const products: Product[] = [
  {
    id: "polera-gundam-tech-project",
    kind: "tee",
    name: "Gundam Tech Project",
    price: "15.990",
    slug: "polera-gundam-tech-project-the-antarctica-project",
  },
  {
    id: "poleron-gundam-tech-project",
    kind: "hoodie",
    name: "Gundam Tech Project",
    price: "28.990",
    slug: "poleron-gundam-tech-project-the-antarctica-project",
  },
  {
    id: "polera-double-nouveau",
    kind: "tee",
    name: "Double Nouveau",
    price: "15.990",
    slug: "polera-double-nouveau-the-antarctica-project",
  },
  {
    id: "poleron-double-nouveau",
    kind: "hoodie",
    name: "Double Nouveau",
    price: "28.990",
    slug: "poleron-double-nouveau-the-antarctica-project",
  },
  {
    id: "polera-hunter-x-project",
    kind: "tee",
    name: "Hunter X Project",
    price: "15.990",
    slug: "polera-hunter-x-project-the-antarctica-project",
  },
  {
    id: "poleron-hunter-x-project",
    kind: "hoodie",
    name: "Hunter X Project",
    price: "28.990",
    slug: "poleron-hunter-x-project-the-antarctica-project",
  },
  {
    id: "polera-transmute",
    kind: "tee",
    name: "Transmute",
    price: "15.990",
    slug: "polera-transmute-the-antarctica-project",
  },
  {
    id: "poleron-transmute",
    kind: "hoodie",
    name: "Transmute",
    price: "28.990",
    slug: "poleron-transmute-the-antarctica-project",
  },
  {
    id: "polera-alchemist-matter",
    kind: "tee",
    name: "Alchemist Matter",
    price: "15.990",
    slug: "polera-alchemist-matter-the-antarctica-project",
  },
  {
    id: "poleron-alchemist-matter",
    kind: "hoodie",
    name: "Alchemist Matter",
    price: "28.990",
    slug: "poleron-alchemist-matter-the-antarctica-project",
  },
  {
    id: "polera-crewneck-current-state",
    kind: "tee",
    name: "Crewneck Current State",
    price: "15.990",
    slug: "polera-crewneck-current-state-the-antarctica-project",
  },
  {
    id: "poleron-crewneck-current-state",
    kind: "hoodie",
    name: "Crewneck Current State",
    price: "28.990",
    slug: "poleron-crewneck-current-state-the-antarctica-project",
  },
  {
    id: "polera-makima-project",
    kind: "tee",
    name: "Makima Project",
    price: "15.990",
    slug: "polera-makima-project-the-antarctica-project",
  },
  {
    id: "poleron-makima-project",
    kind: "hoodie",
    name: "Makima Project",
    price: "28.990",
    slug: "poleron-makima-project-the-antarctica-project",
  },
  {
    id: "cd-chromatic-skies",
    kind: "cd",
    name: "Chromatic Skies",
    price: "8.000",
    slug: "cd-chromatic-skies-the-antarctica-project",
  },
  {
    id: "short-v1",
    kind: "shorts",
    name: "Short V1",
    price: "19.990",
    slug: "short-v1-the-antarctica-project",
  },
  {
    id: "short-v2",
    kind: "shorts",
    name: "Short V2",
    price: "19.990",
    slug: "short-v2-the-antarctica-project",
  },
  {
    id: "polera-the-truth",
    kind: "tee",
    name: "The Truth",
    price: "15.990",
    slug: "polera-the-truth-the-antarctica-project",
  },
  {
    id: "poleron-the-truth",
    kind: "hoodie",
    name: "The Truth",
    price: "28.990",
    slug: "poleron-the-truth-the-antarctica-project",
  },
  {
    id: "cd-transmute",
    kind: "cd",
    name: "Transmute",
    price: "8.000",
    slug: "cd-transmute-the-antarctica-project",
  },
];
