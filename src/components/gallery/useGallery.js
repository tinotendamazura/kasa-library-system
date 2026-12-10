import { useEffect, useState } from 'react';
import { albumList, getUrl, loadAlbum } from '../../services/galleryService';

// Lists every album. Only file names are loaded here, not the files themselves.
export const useAlbums = () => {
  const [state, setState] = useState({ loading: true, byAlbum: {}, failed: [] });

  useEffect(() => {
    let active = true;
    Promise.allSettled(albumList.map(loadAlbum)).then((results) => {
      if (!active) return;
      const byAlbum = {};
      const failed = [];
      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          byAlbum[albumList[index].slug] = result.value;
        } else {
          console.error('Error fetching media:', result.reason);
          failed.push(albumList[index].slug);
        }
      });
      setState({ loading: false, byAlbum, failed });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
};

// Resolves the full-size address of one item when "enabled"
export const useMediaUrl = (item, enabled = true) => {
  const [result, setResult] = useState({ key: null, url: null, failed: false });

  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    getUrl(item)
      .then((url) => active && setResult({ key: item.key, url, failed: false }))
      .catch(() => active && setResult({ key: item.key, url: null, failed: true }));
    return () => {
      active = false;
    };
  }, [item, enabled]);

  return result.key === item.key ? result : { url: null, failed: false };
};
