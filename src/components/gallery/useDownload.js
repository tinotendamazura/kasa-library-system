import { useState } from 'react';
import { getUrl } from '../../services/galleryService';

const saveBlob = (blob, fileName) => {
  const address = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = address;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(address), 60000);
};

// status is null or { text, url? }. It never claims success that did not happen.
export const useDownload = () => {
  const [status, setStatus] = useState(null);

  const download = async (item) => {
    setStatus({ text: 'Preparing download' });
    let url;
    try {
      url = await getUrl(item);
    } catch {
      setStatus({ text: 'This file could not be reached. Please try again.' });
      return;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      saveBlob(await response.blob(), item.downloadName);
      setStatus(null);
    } catch {
      // Storage blocks direct downloads until its CORS rule is set (see cors.json)
      const tab = window.open(url, '_blank');
      if (tab) {
        tab.opener = null;
        setStatus({ text: 'The file opened in a new tab. Save it from there.' });
      } else {
        setStatus({ text: 'Your browser blocked the new tab.', url });
      }
    }
  };

  return { status, download, clearStatus: () => setStatus(null) };
};
