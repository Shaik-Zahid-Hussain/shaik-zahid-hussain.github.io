const PROJECT_DATA = {
  ecommerce: {
    kicker: 'Notion Subpage · Project Summary',
    title: 'End-to-End E-Commerce Medallion ETL Pipeline',
    html: `
      <p><strong>Tech Stack:</strong> PySpark, Delta Lake, Databricks, SQL, AI/BI Dashboards.</p>
      <h4>Architecture Overview</h4>
      <ul>
        <li><strong>Medallion Lakehouse:</strong> Ingested and processed <strong>1.5M+ raw records</strong> across 9 e-commerce datasets into Bronze, Silver, and Gold Delta tables.</li>
        <li><strong>Data Quality:</strong> Reduced geolocation data volume by <strong>98.1%</strong> and implemented quarantine protocols to isolate invalid records.</li>
        <li><strong>Analytics Serving:</strong> Modeled Gold-layer tables (<strong>112K order items, 99K customers</strong>) powering a Databricks AI/BI dashboard tracking <strong>15.42M GMV</strong> and 96,470 delivered orders.</li>
      </ul>
      <p style="margin-top:14px;"><a href="https://github.com/Shaik-Zahid-Hussain/ecommerce-medallion-etl-databricks" target="_blank" rel="noopener noreferrer" class="notion-link">Open GitHub Repository &rarr;</a></p>
    `
  },
  rag: {
    kicker: 'Project Summary',
    title: 'Async RAG Backend',
    html: `
      <p><strong>Tech Stack:</strong> Python, FastAPI, PostgreSQL with pgvector, Redis, Docker, Locust.</p>
      <ul>
        <li><strong>Backend:</strong> Ingests documents and answers questions using retrieved content.</li>
        <li><strong>Retrieval:</strong> Combines vector and keyword search with Redis caching and rate limiting.</li>
        <li><strong>Local benchmark:</strong> 304.39 requests per second, 200 concurrent users, 8,849 requests, zero failures and p95 latency of 760 ms in a 30-second Locust test. The run used a warm cache, local test providers and benchmark-only rate-limit settings; this is not production throughput.</li>
      </ul>
      <p style="margin-top:14px;"><a href="https://github.com/Shaik-Zahid-Hussain/High-Throughput-Async-RAG-Pipeline" target="_blank" rel="noopener noreferrer" class="notion-link">Open GitHub Repository &rarr;</a></p>
    `
  },
  telecom: {
    kicker: 'Notion Subpage · Project Summary',
    title: 'Telecom Churn Prediction & GenAI Retention Lakehouse',
    html: `
      <p><strong>Tech Stack:</strong> Databricks Workflows, PySpark, Delta Lake, Scikit-Learn, Meta Llama 3.1 8B Instruct.</p>
      <h4>Architecture Overview</h4>
      <ul>
        <li><strong>Automated Pipeline:</strong> Processed 7,043 sample customer records through a four-step Databricks workflow.</li>
        <li><strong>Churn Modeling:</strong> Trained a Random Forest classifier on Gold-layer ML tables achieving <strong>79.2% accuracy</strong> and <strong>0.836 ROC-AUC</strong>.</li>
        <li><strong>GenAI Retention:</strong> Integrated Meta Llama 3.1 8B Instruct via Databricks <code>ai_query()</code> to generate draft retention offers for high-risk customers in the sample dataset.</li>
      </ul>
      <p style="margin-top:14px;"><a href="https://github.com/Shaik-Zahid-Hussain/telecom-churn-genai-lakehouse" target="_blank" rel="noopener noreferrer" class="notion-link">Open GitHub Repository &rarr;</a></p>
    `
  },
  retail: {
    kicker: 'Notion Subpage · Project Summary',
    title: 'Purchase Pattern Analytics (Retail Data Analysis)',
    html: `
      <p><strong>Tech Stack:</strong> Python (Pandas), SQLite, SQL, Matplotlib, RFM segmentation.</p>
      <h4>Architecture Overview</h4>
      <ul>
        <li><strong>Data Cleaning:</strong> Processed <strong>541,909 retail transaction rows</strong> and removed 24,283 invalid rows, leaving 517,626 clean rows.</li>
        <li><strong>RFM Segmentation:</strong> Identified <strong>775 Champion customers (17.9%)</strong> contributing <strong>62.1% of revenue from customers with known IDs</strong>.</li>
        <li><strong>Visualization:</strong> Used Matplotlib to visualize purchase patterns and geographic revenue share (UK: 84.8%).</li>
      </ul>
      <p style="margin-top:14px;"><a href="https://github.com/Shaik-Zahid-Hussain/purchase-pattern-analytics" target="_blank" rel="noopener noreferrer" class="notion-link">Open GitHub Repository &rarr;</a></p>
    `
  },
  resume: {
    kicker: 'Resume Summary',
    title: 'Shaik Zahid Hussain — 2026 CSE Graduate',
    html: `
      <p><strong>Location:</strong> Bengaluru, Karnataka · <strong>Phone:</strong> +91 7569548494 · <strong>Email:</strong> <a href="mailto:shaikzahidhussain6@gmail.com" target="_blank" rel="noopener noreferrer" class="notion-link">shaikzahidhussain6@gmail.com</a></p>
      <h4>Experience</h4>
      <ul>
        <li><strong>Data Engineer Intern · Weintern Pvt Ltd</strong> (July 2026 – September 2026): Built SQL and PySpark ETL pipelines in Databricks, improved reporting queries from 12s to 2s, and automated data preparation using Databricks Workflows.</li>
        <li><strong>Data Analyst Intern · Rubixe - AI Solutions Company</strong> (Dec 2025 – May 2026): Cleaned and validated data with Python and SQL; created three Power BI dashboards to reduce manual reporting time by 60%.</li>
      </ul>
      <h4>Education</h4>
      <ul>
        <li><strong>B.Tech in Computer Science &amp; Engineering (CSE)</strong> · Jawaharlal Nehru Technological University, Anantapur (JNTUA), Jan 2026 (CGPA: 7.28/10).</li>
      </ul>
    `
  }
};

const modalBackdrop = document.getElementById('modalBackdrop');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const imageViewer = document.getElementById('imageViewer');
const imageViewerContent = document.getElementById('imageViewerContent');
const imageViewerTitle = document.getElementById('imageViewerTitle');
const imageViewerClose = document.getElementById('imageViewerClose');
const imageViewerZoomLevel = document.getElementById('imageViewerZoomLevel');
const toastEl = document.getElementById('toast');
const openResumeBtn = document.getElementById('openResumeBtn');

const viewerImages = Array.from(document.querySelectorAll('.diagram-card svg, .diagram-card img, .tech-logo'));
let activeImageIndex = -1;
let imageZoom = 1;
let imageViewerPreviousFocus = null;

viewerImages.forEach((image) => {
  const imageTitle = image.closest('.project-row')?.querySelector('.project-title')?.textContent.trim()
    || image.closest('.tech-item')?.querySelector('.tech-label')?.textContent.trim()
    || 'Project';
  image.setAttribute('role', 'button');
  image.setAttribute('tabindex', '0');
  image.setAttribute('aria-label', `Open ${imageTitle} ${image.matches('.tech-logo') ? 'logo' : 'diagram'}`);
});

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2400);
}

function openModal(key) {
  const data = PROJECT_DATA[key];
  if (!data) return;
  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = data.html;
  modalBackdrop.classList.add('open');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
}

function updateImageViewer() {
  const image = viewerImages[activeImageIndex];
  if (!image) return;

  const imageTitle = image.closest('.project-row')?.querySelector('.project-title')?.textContent.trim()
    || image.closest('.tech-item')?.querySelector('.tech-label')?.textContent.trim()
    || 'Project image';
  const isTechLogo = image.matches('.tech-logo');
  const preview = image.cloneNode(true);
  preview.classList.add('image-viewer-media');
  preview.classList.toggle('image-viewer-logo', isTechLogo);
  preview.setAttribute('aria-label', `${imageTitle} ${isTechLogo ? 'logo' : 'diagram'}`);
  preview.style.transform = `scale(${imageZoom})`;
  imageViewerContent.replaceChildren(preview);
  imageViewerTitle.textContent = imageTitle;
  imageViewerZoomLevel.textContent = `${Math.round(imageZoom * 100)}%`;
}

function openImageViewer(index) {
  activeImageIndex = index;
  imageZoom = 1;
  imageViewerPreviousFocus = document.activeElement;
  updateImageViewer();
  imageViewer.classList.add('open');
  imageViewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('image-viewer-open');
  imageViewerClose.focus();
}

function closeImageViewer() {
  imageViewer.classList.remove('open');
  imageViewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('image-viewer-open');
  imageViewerContent.replaceChildren();
  imageViewerPreviousFocus?.focus();
}

function moveImageViewer(step) {
  activeImageIndex = (activeImageIndex + step + viewerImages.length) % viewerImages.length;
  imageZoom = 1;
  updateImageViewer();
}

function changeImageZoom(step) {
  imageZoom = Math.min(3, Math.max(0.5, imageZoom + step));
  updateImageViewer();
}

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal(btn.getAttribute('data-project'));
  });
});

viewerImages.forEach((image, index) => {
  image.addEventListener('click', () => openImageViewer(index));
  image.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openImageViewer(index);
    }
  });
});

imageViewerClose.addEventListener('click', closeImageViewer);
document.getElementById('imageViewerPrev').addEventListener('click', () => moveImageViewer(-1));
document.getElementById('imageViewerNext').addEventListener('click', () => moveImageViewer(1));
document.getElementById('imageViewerZoomOut').addEventListener('click', () => changeImageZoom(-0.25));
document.getElementById('imageViewerZoomIn').addEventListener('click', () => changeImageZoom(0.25));
document.getElementById('imageViewerReset').addEventListener('click', () => {
  imageZoom = 1;
  updateImageViewer();
});
imageViewer.addEventListener('click', (event) => {
  if (event.target === imageViewer || event.target.classList.contains('image-viewer-stage')) {
    closeImageViewer();
  }
});

modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (imageViewer.classList.contains('open')) {
    if (e.key === 'Escape') closeImageViewer();
    if (e.key === 'ArrowLeft') moveImageViewer(-1);
    if (e.key === 'ArrowRight') moveImageViewer(1);
    if (e.key === '+' || e.key === '=') changeImageZoom(0.25);
    if (e.key === '-') changeImageZoom(-0.25);
    return;
  }

  if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
    closeModal();
  }
});

document.querySelectorAll('[data-social]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const platform = btn.getAttribute('data-social');
    showToast(`Replace with your ${platform} profile URL in the HTML`);
  });
});

const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));
const ticks = Array.from(document.querySelectorAll('.toc-tick'));

function updateActiveTick() {
  const scrollY = window.scrollY + 180;
  let currentId = sections[0]?.id || 'intro';
  for (const sec of sections) {
    if (sec.offsetTop <= scrollY) {
      currentId = sec.id;
    }
  }
  ticks.forEach((tick) => {
    tick.classList.toggle('active', tick.getAttribute('data-section') === currentId);
  });
}

window.addEventListener('scroll', updateActiveTick, { passive: true });
updateActiveTick();
