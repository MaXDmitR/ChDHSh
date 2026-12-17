import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { client, urlFor } from '@/sanity';
import SeoHead from '@/components/SeoHead/SeoHead';
import './Gallery.scss';

const Gallery = () => {
  const { year } = useParams();
  const [index, setIndex] = useState(-1);
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!year) return;

    const query = '*[_type == "artwork" && year == $year] | order(_createdAt desc)';
    
    setIsLoading(true);
    client.fetch(query, { year })
      .then((data) => {
        setArtworks(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [year]);

  // ДЛЯ LIGHTBOX: хороша якість, але обмежуємо ширину до 1600px у форматі webp (замість сирого оригіналу на 10 МБ)
  const lightboxSlides = artworks.map(art => ({
    src: urlFor(art.image).width(1600).format('webp').quality(85).url(),
    title: art.title,
    author: art.author
  }));

  return (
    <div className="galleryPage">
      <SeoHead
        title={year ? `Віртуальна галерея — ${year}` : 'Віртуальна галерея'}
        description={
          year
            ? `Віртуальна виставка учнівських робіт «${year}» Черкаської дитячої художньої школи ім. Данила Нарбута.`
            : 'Віртуальна галерея учнівських робіт Черкаської дитячої художньої школи ім. Данила Нарбута.'
        }
        path={`/gallery/${encodeURIComponent(year || '')}`}
      />
      <section className="pageHeader">
        <div className="container">
          <h1 className="pageTitle">Віртуальна галерея</h1>
          <p className="pageSubtitle">
            {/^\d{4}-\d{4}$/.test(year) 
              ? `Виставка найкращих учнівських робіт за ${year} навчальний рік` 
              : `Галерея робіт: ${year}`
            }
          </p>
        </div>
      </section>

      <section className="galleryContent">
        <div className="container">
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>Завантаження робіт...</div>
          ) : artworks.length > 0 ? (
            <div className="galleryGrid">
              {artworks.map((art, i) => (
                <div key={art._id} className="galleryItem" onClick={() => setIndex(i)}>
                  {/* ДЛЯ СІТКИ: 
                      1. .width(600) + .height(450) + .fit('crop') — обрізає та оптимізує на сервері Sanity
                      2. .format('webp') — зменшує розмір на 70%
                      3. .quality(75) — ідеальний компроміс швидкості та якості
                      4. loading="lazy" + decoding="async" — не вантажить фото, поки користувач до них не доскролив
                  */}
                  <img 
                    src={urlFor(art.image).width(600).height(450).fit('crop').format('webp').quality(75).url()} 
                    alt={art.title} 
                    loading="lazy" 
                    decoding="async"
                  />
                  <div className="galleryOverlay">
                    <h4>{art.title}</h4>
                    <span>{art.author}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="emptyGallery">
              <p>Роботи за цей рік ще формуються або переносяться в цифровий формат.</p>
            </div>
          )}
        </div>
      </section>

      <Lightbox 
        open={index >= 0} 
        index={index} 
        close={() => setIndex(-1)} 
        slides={lightboxSlides} 
      />
    </div>
  );
};

export default Gallery;