import { useEffect } from 'react';

function setMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  path = '/',
  image = '',
  type = 'website',
  keywords = '',
  author = '',
  publishedTime = '',
  structuredData = null,
  noIndex = false,
}) {
  useEffect(() => {
    if (title) document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords);
    setMeta('name', 'author', author || 'Taruna Technology');
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    setMeta('property', 'og:type', type);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:site_name', 'Taruna Technology');

    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    if (type === 'article') {
      setMeta('property', 'article:published_time', publishedTime);
      setMeta('property', 'article:author', author || 'Taruna Technology');
    } else {
      setMeta('property', 'article:published_time', '');
      setMeta('property', 'article:author', '');
    }

    if (image) {
      const absImage = image.startsWith('http') ? image : `${window.location.origin}${image}`;
      setMeta('property', 'og:image', absImage);
      setMeta('name', 'twitter:image', absImage);
    } else {
      setMeta('property', 'og:image', '');
      setMeta('name', 'twitter:image', '');
    }

    const canonicalUrl = `${window.location.origin}${path}`;
    setMeta('property', 'og:url', canonicalUrl);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ldId = 'seo-json-ld';
    let ldScript = document.getElementById(ldId);
    if (structuredData) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = ldId;
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(structuredData);
    } else if (ldScript) {
      ldScript.remove();
    }

    return () => {
      const existing = document.getElementById(ldId);
      if (existing) existing.remove();
    };
  }, [title, description, path, image, type, keywords, author, publishedTime, structuredData, noIndex]);

  return null;
}
