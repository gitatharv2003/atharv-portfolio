import cineflowImage from "../assets/cineflow.webp";
import cineflowMobile from "../assets/cineflow-mobile.webp";
import prismImage from "../assets/prism.webp";
import prismMobile from "../assets/prism-mobile.webp";
import salesDashboard from "../assets/analytics/sales-dashboard.png";
import hrDashboard from "../assets/analytics/hr-dashboard.png";

// Rounded sales totals agree with the published project README and dashboard.
export const salesMetrics = [
  { id: "revenue", label: "Total revenue", value: "645K", amount: 645223.18 },
  { id: "profit", label: "Gross profit", value: "296K", amount: 296384.25 },
  { id: "margin", label: "Gross margin", value: "45.94%" },
  { id: "quantity", label: "Quantity sold", value: "6,698" },
  { id: "orders", label: "Orders", value: "2,707" },
];
export const analyticsProjects = [
  {
    id: "sales-analysis",
    title: "Executive Sales Dashboard",
    category: "Business intelligence",
    summary:
      "An executive Power BI report exploring revenue, gross profit, products, and sales channels across 2,707 records and 17 countries.",
    tools: ["Power BI", "DAX", "Data modeling"],
    role: "Dashboard development & analysis",
    visual: "dashboard",
    image: salesDashboard,
    imageWidth: 1302,
    imageHeight: 730,
    imageAlt:
      "Executive sales dashboard with revenue and gross profit measures, monthly comparisons, country rankings, channel revenue, and product-category gross profit.",
    source:
      "https://github.com/gitatharv2003/Executive-Sales-Dashboard-Power-BI",
    artifact: {
      label: "Power BI file",
      href: "https://github.com/gitatharv2003/Executive-Sales-Dashboard-Power-BI/blob/main/Executive_Level_Dashboard.pbix",
    },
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
        body: "Online Store contributed 40.3% of total revenue. The United Kingdom led country revenue at approximately 74.4K, while Camping generated the highest category gross profit at approximately 84.9K. June had the highest monthly revenue at 69.5K and February the lowest at 35.6K. Category findings use gross profit, matching the report's underlying measure.",
      },
      {
        heading: "The result",
        body: "An interactive report bringing key measures, monthly comparisons, top and bottom five countries, channel mix, and category share into a single analytical view.",
      },
    ],
  },
  {
    id: "hr-analytics",
    title: "HR Analytics Dashboard",
    category: "Workforce analytics",
    summary:
      "An interactive Power BI dashboard exploring 1,000 employee records through workforce distributions, location breakdowns, and historical hiring patterns.",
    tools: ["Power BI", "Power Query", "DAX"],
    role: "Dashboard development & descriptive analysis",
    visual: "dashboard",
    image: hrDashboard,
    imageWidth: 1305,
    imageHeight: 730,
    imageAlt:
      "HR analytics dashboard showing 1,000 employee records, 25% remote workers, 75% headquarters workers, an average age of 38.55, department and state distributions, and historical hiring trends.",
    source: "https://github.com/gitatharv2003/HR-Analytics-Power-BI",
    artifact: {
      label: "Power BI file",
      href: "https://github.com/gitatharv2003/HR-Analytics-Power-BI/blob/main/HR_Analytics_Project.pbix",
    },
    details: [
      {
        heading: "The question",
        body: "How are employee records distributed across departments, locations, and demographic groups, and how do hiring counts vary by year?",
      },
      {
        heading: "My approach",
        body: "Built a Power BI report from CSV data using Power Query and DAX, with interactive slicers for department, location, gender, and state. The report brings together workforce distributions and historical hiring trends.",
      },
      {
        heading: "What the data showed",
        body: "The report covers 1,000 employee records: 75% headquarters-based and 25% remote, with an average age of 38.55 years. Engineering is the largest department, Ohio accounts for 82.4% of records, and historical hiring peaked in 2004.",
      },
      {
        heading: "The result",
        body: "A descriptive workforce dashboard, supported by the Power BI file, a business-insights document, and a project presentation. The published screenshot provides a preview of the report; interactive filters are available in the Power BI file.",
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
    visual: "schema",
    source: "https://github.com/gitatharv2003/Online-Bookstore-SQL-Analysis",
    artifact: {
      label: "SQL queries",
      href: "https://github.com/gitatharv2003/Online-Bookstore-SQL-Analysis/blob/main/03_sales_analysis.sql",
    },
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
        body: "A structured set of 20 queries covering sales, customer activity, and inventory questions. The repository provides the PostgreSQL schema and query scripts; running the imports requires the matching Books, Customers, and Orders CSV files.",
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
    screenshots: [
      {
        device: "desktop",
        image: cineflowImage,
        width: 1280,
        height: 1012,
        alt: "CineFlow features Ramayana Part 1 above a row of six editor’s picks.",
      },
      {
        device: "mobile",
        image: cineflowMobile,
        width: 780,
        height: 1688,
        alt: "CineFlow on mobile with trailer controls, movie posters, and bottom navigation.",
      },
    ],
    description:
      "Explore 42 Indian and international films, watch trailers, and save a watchlist in your browser.",
    tools: ["React", "Express", "MongoDB"],
    live: "https://cineflow-green-psi.vercel.app/",
    source: "https://github.com/gitatharv2003/cineflow",
  },
  {
    id: "prism",
    title: "Prism",
    screenshots: [
      {
        device: "desktop",
        image: prismImage,
        width: 1280,
        height: 1012,
        alt: "Prism in light mode with Fuji at Dusk above a masonry photo gallery.",
      },
      {
        device: "mobile",
        image: prismMobile,
        width: 780,
        height: 1688,
        alt: "Prism in dark mode with a mobile search bar, photo filters, and a two-column gallery.",
      },
    ],
    description:
      "Search photos by subject or photographer, switch between masonry and square layouts, and save favorites.",
    tools: ["React", "CSS", "Picsum API"],
    live: "https://gallery-app-kohl-delta.vercel.app/",
    source: "https://github.com/gitatharv2003/Gallery-app",
  },
];
