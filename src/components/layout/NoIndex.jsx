import { usePageMeta } from '../library/usePageMeta';

// Wraps a page that should never appear in search results
const NoIndex = ({ title, children }) => {
  usePageMeta(title, null, { noindex: true });
  return children;
};

export default NoIndex;
