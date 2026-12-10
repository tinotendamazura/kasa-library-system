import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import GalleryHero from '../components/gallery/GalleryHero';
import AlbumBar from '../components/gallery/AlbumBar';
import MediaTile from '../components/gallery/MediaTile';
import AlbumCards from '../components/gallery/AlbumCards';
import MediaViewer from '../components/gallery/MediaViewer';
import DownloadStatus from '../components/gallery/DownloadStatus';
import { useAlbums } from '../components/gallery/useGallery';
import { useDownload } from '../components/gallery/useDownload';
import SiteFooter from '../components/layout/SiteFooter';
import Button from '../components/ui/Button';
import { albumList, sortNewestFirst } from '../services/galleryService';
import { countLabel } from '../services/galleryNames';
import { usePageMeta } from '../components/library/usePageMeta';
import { pageMeta } from '../data/seo';

const meta = pageMeta('/gallery');

const PAGE_SIZE = 24;

const matchesType = (item, type) => type === 'all' || (type === 'videos') === item.isVideo;

// In the "All albums" view an item is named "album~id", inside an album just "id"
const findItem = (items, value, inAll) => items.find((item) => (inAll ? `${item.albumSlug}~${item.id}` : item.id) === value);

const Gallery = () => {
  usePageMeta(meta.title, meta.description);
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { loading, byAlbum, failed } = useAlbums();
  const { status, download, clearStatus } = useDownload();
  const sectionRef = useRef(null);

  const album = albumList.find((entry) => entry.slug === params.get('album'));
  const albumSlug = album?.slug || 'all';
  const type = ['photos', 'videos'].includes(params.get('type')) ? params.get('type') : 'all';
  const itemParam = params.get('item');

  const albumItems = useMemo(
    () => (albumSlug === 'all' ? sortNewestFirst(Object.values(byAlbum).flat()) : byAlbum[albumSlug] || []),
    [byAlbum, albumSlug],
  );
  const filtered = useMemo(() => albumItems.filter((item) => matchesType(item, type)), [albumItems, type]);

  // The number shown goes back to one page whenever the filters change
  const filterKey = `${albumSlug}|${type}`;
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE });
  const count = paging.key === filterKey ? paging.count : PAGE_SIZE;

  const current = itemParam ? findItem(albumItems, itemParam, albumSlug === 'all') : null;
  const viewerItems = current && !matchesType(current, type) ? albumItems : filtered;

  const buildParams = (nextAlbum, nextType, nextItem) => {
    const next = {};
    if (nextAlbum !== 'all') next.album = nextAlbum;
    if (nextType !== 'all') next.type = nextType;
    if (nextItem) next.item = nextItem;
    return next;
  };
  const itemValue = (item) => (albumSlug === 'all' ? `${item.albumSlug}~${item.id}` : item.id);

  const selectAlbum = (slug) => setParams(buildParams(slug, type));

  const selectCard = (slug) => {
    selectAlbum(slug);
    sectionRef.current.scrollIntoView();
  };

  const openItem = (item) => setParams(buildParams(albumSlug, type, itemValue(item)), { state: { viewer: true } });

  const showItem = useCallback(
    (item) => {
      const next = new URLSearchParams(params);
      next.set('item', albumSlug === 'all' ? `${item.albumSlug}~${item.id}` : item.id);
      setParams(next, { replace: true, state: location.state });
    },
    [params, albumSlug, setParams, location.state],
  );

  // Going back keeps the browser history tidy; a shared link has nothing to go back to
  const closeViewer = useCallback(() => {
    if (location.state?.viewer) {
      navigate(-1);
    } else {
      const next = new URLSearchParams(params);
      next.delete('item');
      setParams(next, { replace: true });
    }
  }, [location.state, navigate, params, setParams]);

  const shareUrl = current
    ? `${window.location.origin}/gallery?${new URLSearchParams({ album: current.albumSlug, item: current.id })}`
    : '';

  const unavailable = albumSlug === 'all' ? failed.length === albumList.length : failed.includes(albumSlug);
  const noun = type === 'all' ? 'media' : type;

  return (
    <>
      <main>
        <GalleryHero type={type} onTypeChange={(value) => setParams(buildParams(albumSlug, value))} />
        <AlbumBar selected={albumSlug} onSelect={selectAlbum} />

        <section ref={sectionRef} aria-labelledby="album-title" className="container-kasa scroll-mt-40 py-10 lg:py-14">
          <h2 id="album-title" className="font-serif text-[40px] font-semibold leading-tight">
            {album ? album.name : 'Latest memories'}
          </h2>
          {!loading && !unavailable && <p className="mt-1 text-base text-muted">{countLabel(albumItems)}</p>}

          {loading && <p role="status" className="py-20 text-center text-muted">Loading memories</p>}
          {!loading && unavailable && (
            <p role="alert" className="py-20 text-center text-muted">
              These memories could not be loaded. Please check your connection and refresh the page.
            </p>
          )}
          {!loading && !unavailable && albumSlug === 'all' && failed.length > 0 && (
            <p role="alert" className="mt-3 text-muted">Some albums could not be loaded. Please refresh the page to try again.</p>
          )}
          {!loading && !unavailable && filtered.length === 0 && (
            <p className="mt-8 rounded-card border border-card bg-white px-6 py-16 text-center text-muted">
              No {noun} in {album ? 'this album' : 'the gallery'} yet.
            </p>
          )}
          {!loading && itemParam && !current && (
            <p role="status" className="mt-3 text-muted">The shared item is no longer in the gallery.</p>
          )}

          <div className="masonry mt-8">
            {filtered.slice(0, count).map((item) => (
              <MediaTile key={item.key} item={item} onOpen={openItem} onDownload={download} />
            ))}
          </div>

          {filtered.length > count && (
            <div className="mt-8 flex justify-center">
              <Button variant="navy" onClick={() => setPaging({ key: filterKey, count: count + PAGE_SIZE })}>
                Load more memories
              </Button>
            </div>
          )}
        </section>

        {!loading && albumSlug === 'all' && <AlbumCards byAlbum={byAlbum} onSelect={selectCard} />}
      </main>
      <SiteFooter />

      {current ? (
        <MediaViewer
          items={viewerItems}
          item={current}
          onShow={showItem}
          onClose={closeViewer}
          onDownload={download}
          shareUrl={shareUrl}
          status={status}
          onClearStatus={clearStatus}
        />
      ) : (
        <DownloadStatus status={status} onClose={clearStatus} />
      )}
    </>
  );
};

export default Gallery;
