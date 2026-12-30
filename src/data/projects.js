import cineflowImage from "../assets/cineflow.webp";
import galleryImage from "../assets/gallery.webp";

// Reported project measures, not business impact or live data.
export const salesMetrics = [
  { id: "revenue", label: "Total revenue", value: "645K", amount: 645000 },
  { id: "profit", label: "Gross profit", value: "296K", amount: 296000 },
  { id: "margin", label: "Gross margin", value: "45.94%" },
  { id: "quantity", label: "Quantity sold", value: "6,698" },
  { id: "orders", label: "Orders", value: "2,707" },
];
export const salesInsights = {
  onlineStoreShare: 40,
  leadingCategory: "Camping",
  categoryShare: "28.7%",
  leadingCountries: ["UK", "Germany"],
};

export const analyticsProjects = [
  {
    id: "sales-analysis",
    title: "Executive Sales Dashboard",
    category: "Business intelligence",
    summary:
      "The bigger picture behind the numbers. An interactive Power BI report exploring sales, profitability, and what drives them.",
    tools: ["Power BI", "DAX", "Data modeling"],
    role: "Dashboard development & analysis",
    details: [
      {
        heading: "The question",
        body: "How can revenue, profitability, products, and markets be explored together in one executive view?",
      },
      {
        heading: "My approach",
        body: "Built a Power BI dashboard with data modeling and DAX measures for revenue, gross profit, gross margin, quantity, and orders. Quarter, Month, Product Category, and Country slicers support focused exploration.",
      },
      {
        heading: "What the data showed",
        body: "The UK and Germany led revenue. Online Store drove 40% of sales, and Camping was the leading category at 28.7%. The report compared monthly revenue and profit, with reported revenue of 70K in June and 36K in February.",
      },
      {
        heading: "The result",
        body: "An interactive report bringing key measures, monthly comparisons, top and bottom five countries, channel mix, and category share into a single analytical view.",
      },
    ],
  },
  {
    id: "sql-bookstore",
    title: "Online Bookstore Analysis",
    category: "Database exploration",
    summary:
      "From related tables to useful answers. A PostgreSQL project investigating books, customers, orders, and remaining stock.",
    tools: ["PostgreSQL", "SQL", "Relational data"],
    role: "Database design & SQL analysis",
    details: [
      {
        heading: "The question",
        body: "What can bookstore records tell us about sales by genre and author, top customers, and remaining stock?",
      },
      {
        heading: "My approach",
        body: "Designed three linked PostgreSQL tables for books, customers, and orders, using primary and foreign keys. Loaded the records from CSV files and wrote 20 SQL queries.",
      },
      {
        heading: "The methods",
        body: "Used JOINs, GROUP BY, HAVING, aggregate functions, ORDER BY, LIMIT, and COALESCE to connect records, summarize activity, and answer specific questions.",
      },
      {
        heading: "The result",
        body: "A structured set of 20 queries covering sales, customer activity, and inventory questions, bringing together relational database design and practical SQL analysis.",
      },
    ],
  },
];

export const supportingProject = {
  id: "bookscan-ai",
  title: "BookScan AI",
  role: "Tester · Team project",
  summary:
    "Helping an AI-powered book scanner work reliably. I tested features, verified scan results and Firebase data flow, reported bugs, and retested fixes with the development team.",
  tools: ["OCR / NLP", "Firebase", "Next.js", "Node.js"],
  details: [
    {
      heading: "Project context",
      body: "A group project building an OCR and NLP book recognition application using Next.js, Node.js, Firebase, and Vercel.",
    },
    {
      heading: "My contribution",
      body: "Contributed as a tester: checked features, verified scan results and backend data flow, identified and reported issues, and retested the team's fixes.",
    },
  ],
};

export const additionalBuilds = [
  {
    id: "cineflow",
    title: "CineFlow",
    image: cineflowImage,
    width: 1120,
    height: 535,
    description:
      "A responsive movie discovery interface for exploring trending, popular, and top-rated films.",
    tools: ["React", "Tailwind CSS"],
    live: "https://cineflow-green-psi.vercel.app/",
    source: "https://github.com/gitatharv2003/cineflow",
  },
  {
    id: "gallery-showcase",
    title: "Gallery Showcase",
    image: galleryImage,
    width: 1120,
    height: 532,
    description:
      "An image gallery built around responsive layouts, image previews, and a clear browsing experience.",
    tools: ["React", "CSS"],
    live: "https://gallery-app-kohl-delta.vercel.app/",
    source: "https://github.com/gitatharv2003/Gallery-app",
  },
];
