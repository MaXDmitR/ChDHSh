import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as FaIcons from 'react-icons/fa'; // Імпортуємо всі іконки, як робили в Предметах
import { client, urlFor } from '@/sanity'; // Підключаємо Sanity
import SeoHead from '@/components/SeoHead/SeoHead';
import './Home.scss';

export const Home = () => {
  // Стейти для наших даних
  const [subjects, setSubjects] = useState([]);
  const [recentArtworks, setRecentArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // 1. Беремо перші 4 предмети, відсортовані за порядковим номером
        const subjectsQuery = '*[_type == "subject"] | order(order asc)[0...4]';
        
        // 2. Беремо 4 найсвіжіші дитячі роботи (неважливо з якого року)
        const artworksQuery = '*[_type == "artwork"] | order(_createdAt desc)[0...4]';

        // Запускаємо запити паралельно
        const [fetchedSubjects, fetchedArtworks] = await Promise.all([
          client.fetch(subjectsQuery),
          client.fetch(artworksQuery)
        ]);

        setSubjects(fetchedSubjects);
        setRecentArtworks(fetchedArtworks);
        setIsLoading(false);
      } catch (error) {
        console.error('Помилка завантаження головної сторінки:', error);
        setIsLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="homePage">
      <SeoHead
        title="Черкаська дитяча художня школа ім. Данила Нарбута — Офіційний сайт"
        description="Офіційний сайт Черкаської дитячої художньої школи ім. Данила Нарбута (м. Черкаси, вул. Хрещатик, 214). Мистецька освіта для дітей від 6 до 18 років: вступ, рівні навчання, предмети, викладачі, віртуальна галерея учнівських робіт."
        path="/"
      />
      
      {/* 1. HERO СЕКЦІЯ */}
      <section className="homeHero">
        <div className="container homeHeroContainer">
          <div className="homeHeroContent">
            <h1 className="homeHeroTitle">Черкаська дитяча художня школа ім. Данила Нарбута</h1>
            <p className="homeHeroText">
              Мистецтво, що надихає змалечку. Черкаська дитяча художня школа ім. Данила Нарбута — це простір, де розкриваються таланти, формується художній смак та народжуються майбутні митці. Запрошуємо до нашої творчої родини!
            </p>
            <div className="homeHeroButtons">
              {/* Тут можна залишити статичний лінк на правила прийому */}
              <Link to="/admissionrules" className="btn btnPrimary">Вступ</Link>
              {/* Лінк на віртуальну галерею */}
              <Link to="/works-archive" className="btn btnSecondary">Віртуальна галерея</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. СЕКЦІЯ НАПРЯМКІВ (з Sanity) */}
      <section className="homeDirections">
        <div className="container">
          <h2 className="homeSectionTitle">Наші освітні напрямки</h2>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>Завантаження...</div>
          ) : (
            <div className="homeDirectionsGrid">
              {subjects.map((subject) => {
                // Динамічна іконка, як на сторінці Предметів
                const IconComponent = FaIcons[subject.iconName] || FaIcons.FaBookOpen;
                const desc = subject.description || '';
                
                return (
                  <div key={subject._id} className="directionCard">
                    <div className="directionCardIcon">
                      <IconComponent />
                    </div>
                    <h3 className="directionCardTitle">{subject.title}</h3>
                    {/* Обрізаємо опис, якщо він занадто довгий, щоб картки були рівними */}
                    <p className="directionCardText">
                      {desc.length > 100 
                        ? `${desc.substring(0, 100)}...` 
                        : desc}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. ПРЕВ'Ю ГАЛЕРЕЇ (з Sanity) */}
      <section className="homeGalleryPreview">
        <div className="container">
          <h2 className="homeSectionTitle">Нові роботи наших учнів</h2>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>Завантаження...</div>
          ) : (
            <div className="homeGalleryGrid">
              {recentArtworks.map((art) => (
                <div key={art._id} className="galleryPreviewItem">
                  {art.image && (
                    <img 
                      src={urlFor(art.image).url()} 
                      alt={art.title || 'Дитяча робота'} 
                      className="galleryPreviewImg" 
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="homeGalleryCenterBtn">
            <Link to="/works-archive" className="btn btnPrimary">Переглянути всі роботи</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;