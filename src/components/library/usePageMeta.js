import { useEffect } from 'react';

// Sets the browser tab title and meta description while a page is open
export const usePageMeta = (title, description) => {
  useEffect(() => {
    if (!title) return undefined;
    const previousTitle = document.title;
    let tag = document.querySelector('meta[name="description"]');
    const created = !tag;
    if (created) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    const previousDescription = tag.content;
    document.title = title;
    tag.content = (description || '').replace(/\s+/g, ' ').slice(0, 160);

    return () => {
      document.title = previousTitle;
      if (created) tag.remove();
      else tag.content = previousDescription;
    };
  }, [title, description]);
};
