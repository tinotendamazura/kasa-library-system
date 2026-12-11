import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../../data/seo';

// [selector, attribute holding the value, how to create the tag if it is missing]
const tags = {
  description: ['meta[name="description"]', 'content', { name: 'description' }],
  canonical: ['link[rel="canonical"]', 'href', { rel: 'canonical' }, 'link'],
  ogTitle: ['meta[property="og:title"]', 'content', { property: 'og:title' }],
  ogDescription: ['meta[property="og:description"]', 'content', { property: 'og:description' }],
  ogUrl: ['meta[property="og:url"]', 'content', { property: 'og:url' }],
  twitterTitle: ['meta[name="twitter:title"]', 'content', { name: 'twitter:title' }],
  twitterDescription: ['meta[name="twitter:description"]', 'content', { name: 'twitter:description' }],
  robots: ['meta[name="robots"]', 'content', { name: 'robots' }],
};

const setTag = (key, value) => {
  const [selector, attribute, attributes, element = 'meta'] = tags[key];
  let tag = document.head.querySelector(selector);
  const created = !tag;
  if (created) {
    if (value == null) return () => {};
    tag = document.createElement(element);
    Object.entries(attributes).forEach(([name, val]) => tag.setAttribute(name, val));
    document.head.appendChild(tag);
  }
  const previous = tag.getAttribute(attribute);
  if (value == null) tag.remove();
  else tag.setAttribute(attribute, value);
  return () => {
    if (created) tag.remove();
    else if (value == null) document.head.appendChild(tag);
    else tag.setAttribute(attribute, previous);
  };
};

// Sets the tab title, description, canonical address and link-preview text while a page is open.
// Pass { noindex: true } for pages that should not appear in search results.
export const usePageMeta = (title, description, { noindex = false } = {}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!title && !noindex) return undefined;
    const previousTitle = document.title;
    const text = description ? description.replace(/\s+/g, ' ').slice(0, 160) : null;
    const url = `${site.url}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    if (title) document.title = title;

    const undo = [
      ...(title ? [setTag('ogTitle', title), setTag('twitterTitle', title)] : []),
      ...(text ? [setTag('description', text), setTag('ogDescription', text), setTag('twitterDescription', text)] : []),
      noindex ? setTag('canonical', null) : setTag('canonical', url),
      setTag('ogUrl', url),
      setTag('robots', noindex ? 'noindex' : 'max-image-preview:large'),
    ];

    return () => {
      document.title = previousTitle;
      undo.reverse().forEach((restore) => restore());
    };
  }, [title, description, noindex, pathname]);
};
