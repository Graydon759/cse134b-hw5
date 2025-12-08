// project-card.js
// Custom element for my project cards (CSE 134B)
// I rewrote this a few times so sorry if the structure is weird.

class ProjectCard extends HTMLElement {

    constructor() {
      super();
      this.root = this.attachShadow({ mode: "open" });
    }
  
    // I only want to re-render when these attributes are touched
    static get observedAttributes() {
      return [
        "title",
        "description",
        "image-src",
        "image-alt",
        "href",
        "date",
        "tags"
      ];
    }
  
    connectedCallback() {
      // first time it appears on the page
      this.update();
    }
  
    attributeChangedCallback() {
      // whenever attributes change after being added
      this.update();
    }
  
    // convenience helper so I don't repeat null checks everywhere
    readAttr(name, fallback = "") {
      const v = this.getAttribute(name);
      return v !== null ? v : fallback;
    }
  
    update() {
      // pulling attributes w/ some default values
      const title   = this.readAttr("title", "Untitled");
      const desc    = this.readAttr("description", "No description...");
      const imgSrc  = this.readAttr("image-src", "images/placeholder.png");
      const imgAlt  = this.readAttr("image-alt", title);
      const link    = this.readAttr("href", "#");
      const date    = this.readAttr("date", "");
      const tags    = this.readAttr("tags", "");
  
      // tags could be "something · something else"
      let tagList = [];
      if (tags.length > 0) {
        tagList = tags.split("·").map(t => t.trim()).filter(Boolean);
      }
  
      // NOTE: CSS is kept simple because the site already defines vars.
      this.root.innerHTML = `
        <style>
          .card {
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: var(--card-radius);
            padding: var(--card-padding);
            display: flex;
            flex-direction: column;
            gap: .75rem;
          }
  
          .thumb img {
            width: 100%;
            height: 180px;
            object-fit: cover;
            border-radius: calc(var(--card-radius) - 4px);
          }
  
          h2 {
            margin: 0;
            font-size: var(--card-title-size);
            color: var(--card-text-color);
          }
  
          p {
            margin: 0;
            color: var(--card-muted-color);
          }
  
          .meta {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-wrap: wrap;
            gap: .5rem;
            font-size: .85rem;
          }
  
          .meta li::before {
            content: "• ";
          }
  
          a {
            margin-top: auto;
            color: var(--card-link-color);
            text-decoration: none;
            font-weight: 600;
          }
  
          a:hover {
            text-decoration: underline;
          }
        </style>
  
        <article class="card">
          <div class="thumb">
            <img src="${imgSrc}" alt="${imgAlt}">
          </div>
  
          <h2>${title}</h2>
          <p>${desc}</p>
  
          <ul class="meta">
            ${date ? `<li>${date}</li>` : ""}
            ${
              tagList.length > 0
                ? tagList.map(t => `<li>${t}</li>`).join("")
                : ""
            }
          </ul>
  
          <a href="${link}" target="_blank" rel="noopener noreferrer">
            Learn more →
          </a>
        </article>
      `;
    }
  }
  
  customElements.define("project-card", ProjectCard);
  