import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Gamepad2,
} from 'lucide-react';
import {
  PROGRAM_CATALOG,
  PROGRAM_CATEGORIES,
  type AcademyProgramView,
  type ProgramCategoryId,
} from '../../data/programCatalog';
import portalClassroomToolsImg from '../../assets/images/portal_classroom_tools_1797287682433.jpg';
import portalManagementAdminImg from '../../assets/images/portal_management_admin_1797287685190.jpg';
import { INITIAL_MUSHAF_SURAHS, toArabicDigits, TOTAL_MUSHAF_PAGES } from '../../utils/mushafData';
import { prefetchProgram } from '../../utils/programPrefetch';
import { getCachedBooksSummary } from '../books/booksStorage';
import { getCachedScheduleSummary } from '../schedule/scheduleStore';
import { getConnect4GamesSummary } from '../games/ConnectFourGame';

export type { AcademyProgramView } from '../../data/programCatalog';

interface HomeGatewayProps {
  onNavigate: (view: AcademyProgramView) => void;
  onPrewarmView?: (view: AcademyProgramView) => void;
  resetSignal?: number;
}

const MUSHAF_LAST_PAGE_KEY = 'talakah_mushaf_last_page_v1';

const PORTAL_VISUALS: Record<
  ProgramCategoryId,
  {
    imageSrc: string;
    imageAlt: string;
    ctaLabel: string;
    themeClass: string;
    icon: typeof BookOpen;
  }
> = {
  classroom: {
    imageSrc: portalClassroomToolsImg,
    imageAlt: 'مصحف مفتوح وأداة قلم إلكتروني لأدوات الحصة والشرح',
    ctaLabel: 'فتح أدوات الحصة',
    themeClass: 'is-portal-classroom',
    icon: BookOpen,
  },
  management: {
    imageSrc: portalManagementAdminImg,
    imageAlt: 'مفكرة جدول أسبوعي وملفات متابعة الطلاب وتقارير الحصص',
    ctaLabel: 'فتح المتابعة والإدارة',
    themeClass: 'is-portal-management',
    icon: ClipboardCheck,
  },
};

function getSavedMushafPosition(): { pageNum: number; surahName: string } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MUSHAF_LAST_PAGE_KEY);
    if (!raw) return null;
    const pageNum = Number.parseInt(raw, 10);
    if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > TOTAL_MUSHAF_PAGES) {
      return null;
    }
    let surahName = INITIAL_MUSHAF_SURAHS[0]?.name || 'الفاتحة';
    for (const s of INITIAL_MUSHAF_SURAHS) {
      if (s.startPage <= pageNum) {
        surahName = s.name;
      } else {
        break;
      }
    }
    return { pageNum, surahName };
  } catch {
    return null;
  }
}

export const HomeGateway: React.FC<HomeGatewayProps> = ({
  onNavigate,
  onPrewarmView,
  resetSignal = 0,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategoryId | null>(null);
  const [failedImages, setFailedImages] = useState<Partial<Record<ProgramCategoryId, boolean>>>({});

  const savedMushafPos = useMemo(() => getSavedMushafPosition(), []);
  const booksSummary = useMemo(() => getCachedBooksSummary(), []);
  const scheduleSummary = useMemo(() => getCachedScheduleSummary(), []);
  const gamesSummary = useMemo(() => getConnect4GamesSummary(), []);

  useEffect(() => {
    if (resetSignal > 0) {
      setSelectedCategory(null);
    }
  }, [resetSignal]);

  const activeCategoryMeta = useMemo(
    () => PROGRAM_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? null,
    [selectedCategory]
  );

  const activeItems = useMemo(
    () =>
      selectedCategory
        ? PROGRAM_CATALOG.filter((item) => item.category === selectedCategory)
        : [],
    [selectedCategory]
  );

  const prewarmCard = (view: AcademyProgramView) => {
    prefetchProgram(view);
    onPrewarmView?.(view);
  };

  const prewarmPortalPrograms = (categoryId: ProgramCategoryId) => {
    for (const item of PROGRAM_CATALOG) {
      if (item.category === categoryId) {
        prefetchProgram(item.id);
      }
    }
  };

  const renderResumeChip = (id: AcademyProgramView) => {
    if (id === 'mushaf' && savedMushafPos) {
      return (
        <div className="home-resume-chip">
          <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {savedMushafPos.pageNum > 1
              ? `أكمل من سورة ${savedMushafPos.surahName} · ص ${toArabicDigits(savedMushafPos.pageNum)}`
              : `آخر موضع: سورة ${savedMushafPos.surahName} · ص ${toArabicDigits(savedMushafPos.pageNum)}`}
          </span>
        </div>
      );
    }

    if (id === 'books' && booksSummary && booksSummary.count > 0 && booksSummary.lastBookTitle) {
      return (
        <div className="home-resume-chip">
          <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {booksSummary.lastBookTitle}
            {booksSummary.lastBookPage ? ` · ص ${toArabicDigits(booksSummary.lastBookPage)}` : ''}
          </span>
        </div>
      );
    }

    if (id === 'schedule' && scheduleSummary.totalCount > 0) {
      return (
        <div className="home-resume-chip">
          <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {scheduleSummary.nextSessionLabel
              ? `اليوم ${toArabicDigits(scheduleSummary.todayCount)} · القادم: ${scheduleSummary.nextSessionLabel}`
              : `${toArabicDigits(scheduleSummary.totalCount)} حصة أسبوعياً`}
          </span>
        </div>
      );
    }

    if (id === 'games' && gamesSummary.totalGames > 0) {
      return (
        <div className="home-resume-chip">
          <Gamepad2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {`مكتمل ${toArabicDigits(gamesSummary.totalGames)} جولة · فوز الأزرق ${toArabicDigits(gamesSummary.p1Wins)}`}
          </span>
        </div>
      );
    }

    return null;
  };

  if (!selectedCategory || !activeCategoryMeta) {
    return (
      <main id="platform-home">
        <section className="home-hero">
          <h1 className="home-hero-title">اختر القسم للبدء</h1>
        </section>

        <section className="home-portals-grid" aria-label="الأقسام الرئيسية للمنصة">
          {PROGRAM_CATEGORIES.map((category) => {
            const items = PROGRAM_CATALOG.filter((item) => item.category === category.id);
            const visual = PORTAL_VISUALS[category.id];
            const PortalIcon = visual.icon;
            const isBroken = Boolean(failedImages[category.id]);

            return (
              <button
                key={category.id}
                type="button"
                id={`gateway-portal-${category.id}`}
                className={`home-portal-card ${visual.themeClass}`}
                onMouseEnter={() => prewarmPortalPrograms(category.id)}
                onFocus={() => prewarmPortalPrograms(category.id)}
                onClick={() => {
                  setSelectedCategory(category.id);
                  if (typeof window !== 'undefined') {
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }
                }}
              >
                <div className="home-portal-media">
                  {!isBroken ? (
                    <img
                      src={visual.imageSrc}
                      alt={visual.imageAlt}
                      referrerPolicy="no-referrer"
                      className="home-portal-img"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                      }
                    />
                  ) : (
                    <div className="home-portal-fallback" aria-hidden="true">
                      <PortalIcon className="w-12 h-12" strokeWidth={1.6} />
                    </div>
                  )}
                  <span className="home-portal-media-scrim" aria-hidden="true" />
                </div>

                <div className="home-portal-body">
                  <div className="home-portal-title-row">
                    <span className="home-portal-icon" aria-hidden="true">
                      <PortalIcon className="w-5 h-5" strokeWidth={2.1} />
                    </span>
                    <h2 className="home-portal-title">{category.label}</h2>
                    <span className="home-portal-count">
                      {toArabicDigits(items.length)} برامج
                    </span>
                  </div>

                  <p className="home-portal-desc">{category.description}</p>

                  <p className="home-portal-summary">
                    {items.map((item) => item.navLabel).join(' · ')}
                  </p>

                  <div className="home-portal-footer">
                    <span className="home-portal-cta">{visual.ctaLabel}</span>
                    <span className="home-portal-arrow" aria-hidden="true">
                      <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </main>
    );
  }

  return (
    <main id="platform-home">
      <section className="home-opened-header">
        <div className="home-opened-bar">
          <button
            type="button"
            id="home-back-portals-btn"
            className="home-back-btn"
            onClick={() => setSelectedCategory(null)}
          >
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>الأقسام الرئيسية</span>
          </button>

          <div className="home-workspace-tabs" role="tablist" aria-label="تبديل القسم">
            {PROGRAM_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                className={`home-workspace-tab ${selectedCategory === category.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="home-opened-title-block">
          <div className="home-opened-title-row">
            <h1 className="home-hero-title">{activeCategoryMeta.label}</h1>
            <span className="home-section-sep" aria-hidden="true">
              ·
            </span>
            <span className="home-section-meta">{toArabicDigits(activeItems.length)} برامج</span>
          </div>
          <p className="home-opened-subtitle">{activeCategoryMeta.description}</p>
        </div>
      </section>

      <section className="home-programs-grid" aria-label={activeCategoryMeta.label}>
        {activeItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              id={item.cardDomId}
              className={`home-program-card ${item.cardThemeClass}`}
              onMouseEnter={() => prewarmCard(item.id)}
              onFocus={() => prewarmCard(item.id)}
              onPointerDown={() => prewarmCard(item.id)}
              onClick={() => onNavigate(item.id)}
            >
              <div className="home-card-top">
                <span className="home-card-icon" aria-hidden="true">
                  <Icon className="w-6 h-6" strokeWidth={2.1} />
                </span>
                <h2 className="home-card-title">{item.label}</h2>
                <span className="home-card-arrow" aria-hidden="true">
                  <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
                </span>
              </div>

              <p className="home-card-desc">{item.description}</p>

              {renderResumeChip(item.id)}
            </button>
          );
        })}
      </section>
    </main>
  );
};

export default HomeGateway;
