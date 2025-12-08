class ProjectCard extends HTMLElement {
    constructor() {
      super();
  
      const shadow = this.attachShadow({ mode: "open" });
  
      const title = this.getAttribute("title") || "Project title";
      const description =
        this.getAttribute("description") ||
        "Short description of the project goes here.";
      const href = this.getAttribute("href") || "#";
      const imageSrc =
        this.getAttribute("image-src") ||
        "https://via.placeholder.com/600x300?text=Project+Preview";
      const imageAlt =
        this.getAttribute("image-alt") || `Screenshot of ${title}`;
      const date = this.getAttribute("date") || "";
      const tags = this.getAttribute("tags") || "";
  
      shadow.innerHTML = `
        <style>
          :host {
            display: block;
          }
  
          .card {
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: var(--card-radius);
            padding: var(--card-padding);
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            color: var(--card-text-color);
          }
  
          .card-media img {
            width: 100%;
            height: 180px;
            object-fit: cover;
            border-radius: calc(var(--card-radius) - 0.25rem);
            display: block;
          }
  
          .card-title {
            font-size: var(--card-title-size);
            margin: 0;
            color: var(--card-text-color);
          }
  
          .card-description {
            margin: 0;
            color: var(--card-muted-color);
            line-height: 1.5;
          }
  
          .card-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            font-size: 0.85rem;
            color: var(--card-muted-color);
            list-style: none;
            padding: 0;
            margin: 0.25rem 0 0;
          }
  
          .card-meta li::before {
            content: "• ";
          }
  
          .card-link {
            margin-top: auto;
            align-self: flex-start;
            text-decoration: none;
            font-weight: 600;
            color: var(--card-link-color);
          }
  
          .card-link:hover,
          .card-link:focus-visible {
            text-decoration: underline;
          }
        </style>
  
        <article class="card">
          <picture class="card-media">
            <img src="${imageSrc}" alt="${imageAlt}" loading="lazy">
          </picture>
  
          <div class="card-body">
            <h2 class="card-title">${title}</h2>
            <p class="card-description">${description}</p>
  
            <ul class="card-meta">
              ${date ? `<li>${date}</li>` : ""}
              ${tags ? `<li>${tags}</li>` : ""}
            </ul>
  
            <a class="card-link" href="${href}" target="_blank" rel="noopener">
              Learn more →
            </a>
          </div>
        </article>
      `;
    }
  }
  
  customElements.define("project-card", ProjectCard);
  