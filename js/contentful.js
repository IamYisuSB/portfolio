/* ==========================================================================
   Sincronización en vivo de Proyectos con Contentful (mismo espacio que
   fooserd.com). Usa el token de Content Delivery API (solo lectura de
   contenido publicado) — es seguro exponerlo en el navegador, es su uso
   previsto. Nunca pongas aquí el token de Preview (contenido en borrador).
   ========================================================================== */

const CONTENTFUL_SPACE_ID = 'zd263mq3ypxv';
const CONTENTFUL_ENVIRONMENT = 'master';
const CONTENTFUL_DELIVERY_TOKEN = 'b--7Hr1k6xeuQnkC9pad4cPpoqzQf2Z-MIRmVvmr5wo';
const CONTENTFUL_IMG_PARAMS = '?w=1200&q=75&fm=jpg';

function resolveContentfulAsset(link, assetsById) {
  const id = link && link.sys && link.sys.id;
  const asset = id && assetsById[id];
  const url = asset && asset.fields && asset.fields.file && asset.fields.file.url;
  if (!url) return null;
  return url.startsWith('//') ? `https:${url}` : url;
}

function mapContentfulEntry(item, assetsById) {
  const f = item.fields;
  const cover = resolveContentfulAsset(f.image, assetsById);
  const gallery = (f.gallery || [])
    .map((ref) => resolveContentfulAsset(ref, assetsById))
    .filter(Boolean)
    .map((url) => `${url}${CONTENTFUL_IMG_PARAMS}`);

  return {
    title: { es: f.title || '', en: f.titleEn || f.title || '' },
    description: {
      es: f.subtitle || f.description || '',
      en: f.subtitleEn || f.descriptionEn || f.subtitle || '',
    },
    longDescription: {
      es: f.description || f.overview || f.subtitle || '',
      en: f.descriptionEn || f.overviewEn || f.subtitleEn || '',
    },
    image: cover ? `${cover}${CONTENTFUL_IMG_PARAMS}` : '',
    gallery,
    tags: (f.technologies && f.technologies.length ? f.technologies : f.tags) || [],
    colors: f.colors || [],
    link: f.link || undefined,
  };
}

async function fetchContentfulProjects() {
  const url =
    `https://cdn.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/environments/${CONTENTFUL_ENVIRONMENT}/entries` +
    `?content_type=project&include=2&order=-sys.createdAt&access_token=${CONTENTFUL_DELIVERY_TOKEN}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Contentful respondió ${res.status}`);
  const data = await res.json();

  const assetsById = {};
  ((data.includes && data.includes.Asset) || []).forEach((asset) => {
    assetsById[asset.sys.id] = asset;
  });

  return data.items
    .map((item) => mapContentfulEntry(item, assetsById))
    .filter((project) => project.image);
}

async function syncProjectsFromContentful() {
  try {
    const liveProjects = await fetchContentfulProjects();
    if (liveProjects.length) {
      PROJECTS = liveProjects;
      if (typeof renderProjects === 'function') renderProjects();
    }
  } catch (err) {
    console.warn('No se pudo sincronizar con Contentful, se mantiene el contenido local.', err);
  }
}

document.addEventListener('DOMContentLoaded', syncProjectsFromContentful);
