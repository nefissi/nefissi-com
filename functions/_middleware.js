const ROUTE_META = {
  "/devsecops": {
    title: "Mohamed Ali NEFISSI — Ingénieur DevSecOps / DevOps & Automatisation Cloud",
    description: "Ingénieur DevSecOps & DevOps (AWS/Azure, Terraform, CloudFormation, GitHub Actions, GitLab CI, Airflow) · +1 000 comptes sécurisés · Certifié GitLab Security & CI/CD.",
    url: "https://nefissi.com/devsecops"
  },
  "/devops": {
    title: "Mohamed Ali NEFISSI — Ingénieur DevSecOps / DevOps & Automatisation Cloud",
    description: "Ingénieur DevSecOps & DevOps (AWS/Azure, Terraform, CloudFormation, GitHub Actions, GitLab CI, Airflow) · +1 000 comptes sécurisés · Certifié GitLab Security & CI/CD.",
    url: "https://nefissi.com/devsecops"
  },
  "/python": {
    title: "Mohamed Ali NEFISSI — Ingénieur Développement Python Senior",
    description: "Ingénieur Logiciel Python Senior : Backend, API REST, Serverless AWS Lambda, Pytest (30→80%), SonarQube, Refactoring, CI/CD & Data Engineering.",
    url: "https://nefissi.com/python"
  },
  "/data-engineer": {
    title: "Mohamed Ali NEFISSI — Data Engineer (Python, SQL, ETL & Cloud)",
    description: "Data Engineer spécialisé en pipelines ETL Python/Pandas, Apache Airflow, PostgreSQL, Oracle PL/SQL, BigQuery, AWS S3/Lambda et qualité des données.",
    url: "https://nefissi.com/data-engineer"
  },
  "/scrum-master": {
    title: "Mohamed Ali NEFISSI — Scrum Master Certifié (PSM I / PSPO I) & DevSecOps",
    description: "Scrum Master SAFe (PSM I / PSPO I) & Ingénieur DevSecOps · Équipe internationale France–Inde de 14 personnes · PI Planning, ART Sync & facilitation Agile.",
    url: "https://nefissi.com/scrum-master"
  },
  "/lead-dev": {
    title: "Mohamed Ali NEFISSI — Tech Lead Python / Cloud",
    description: "Tech Lead Python / Cloud (coordination technique de 7 personnes chez Bouygues Telecom) · Architecture, revues de code, qualité logicielle, CI/CD & mentoring.",
    url: "https://nefissi.com/lead-dev"
  }
};

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const meta = ROUTE_META[path];

  const response = await context.next();
  if (!meta) return response;

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      }
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      }
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      }
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      }
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", meta.url);
      }
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.url);
      }
    })
    .transform(response);
}
