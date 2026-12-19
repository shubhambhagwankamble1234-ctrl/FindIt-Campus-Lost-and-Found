import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutAndDemo } from './components/AboutAndDemo';
import { CampusExplorer } from './components/CampusExplorer';
import { ClaimItemModal } from './components/ClaimItemModal';
import { ClaimTimeline } from './components/ClaimTimeline';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ItemDetailsModal } from './components/ItemDetailsModal';
import { ItemsBoard } from './components/ItemsBoard';
import { MiniDetective } from './components/MiniDetective';
import { Navbar } from './components/Navbar';
import { ReportItemModal } from './components/ReportItemModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ToastContainer } from './components/Toast';
import { FEATURE_COPY } from './i18n/featuresCopy';
import { TRANSLATIONS } from './i18n/translations';
import type {
  CategoryFilter,
  ClaimRequest,
  ClaimStage,
  FeedbackEntry,
  FoundItem,
  Language,
  SortOption,
  Theme,
  ToastMessage,
} from './types';
import {
  loadClaims,
  loadFeedback,
  loadItems,
  loadLanguage,
  loadTheme,
  resetAllDemoData,
  saveClaims,
  saveFeedback,
  saveItems,
  saveLanguage,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [items, setItems] = useState<FoundItem[]>(() => loadItems());
  const [claims, setClaims] = useState<ClaimRequest[]>(() => loadClaims());
  const [feedback, setFeedback] = useState<FeedbackEntry[]>(() => loadFeedback());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [language, setLanguage] = useState<Language>(() => loadLanguage());

  // Filter & Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Modal State
  const [reportOpen, setReportOpen] = useState(false);
  const [detailsItem, setDetailsItem] = useState<FoundItem | null>(null);
  const [claimItem, setClaimItem] = useState<FoundItem | null>(null);

  // Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const t = TRANSLATIONS[language];
  const f = FEATURE_COPY[language];

  // Sync dark class & document lang
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    saveLanguage(language);
  }, [language]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (type: ToastMessage['type'], message: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  // Dynamic statistics
  const stats = useMemo(() => {
    let available = 0;
    let claimed = 0;
    let requested = 0;
    let userReported = 0;

    for (const item of items) {
      if (item.status === 'Available') available += 1;
      else if (item.status === 'Claimed') claimed += 1;
      else if (item.status === 'Claim Requested') requested += 1;
      if (item.isUserSubmitted) userReported += 1;
    }

    return {
      total: items.length,
      available,
      claimed,
      requested,
      userReported,
    };
  }, [items]);

  // Filtered & sorted items
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = items.filter((item) => {
      const categoryMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      const dateA = Date.parse(a.dateFound) || a.createdAt;
      const dateB = Date.parse(b.dateFound) || b.createdAt;
      if (sortBy === 'oldest') {
        return dateA !== dateB ? dateA - dateB : a.createdAt - b.createdAt;
      }
      return dateA !== dateB ? dateB - dateA : b.createdAt - a.createdAt;
    });
  }, [items, searchQuery, selectedCategory, sortBy]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleReportSubmit = (newItem: FoundItem) => {
    const updated = [newItem, ...items];
    setItems(updated);
    const saved = saveItems(updated);
    if (!saved) {
      showToast('error', t.common.errorStorage);
      return;
    }
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('newest');
    showToast('success', t.reportModal.successToast);
    const boardEl = document.getElementById('browse');
    if (boardEl) {
      boardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleClaimSubmit = (request: ClaimRequest) => {
    const target = items.find((item) => item.id === request.itemId);
    if (!target || target.status !== 'Available') {
      return;
    }

    const updatedClaims = [request, ...claims];
    const updatedItems = items.map((item) =>
      item.id === request.itemId
        ? { ...item, status: 'Claim Requested' as const }
        : item
    );

    setClaims(updatedClaims);
    setItems(updatedItems);

    const ok1 = saveClaims(updatedClaims);
    const ok2 = saveItems(updatedItems);
    if (!ok1 || !ok2) {
      showToast('error', t.common.errorStorage);
      return;
    }

    showToast('success', t.claimModal.successToast);
  };

  const handleUpdateClaimStage = (claimId: string, nextStage: ClaimStage) => {
    const updatedClaims = claims.map((claim) =>
      claim.id === claimId ? { ...claim, stage: nextStage } : claim
    );
    setClaims(updatedClaims);
    const ok = saveClaims(updatedClaims);
    if (!ok) {
      showToast('error', t.common.errorStorage);
    }
  };

  const handleFeedbackSubmit = (payload: {
    studentName: string;
    rating: number;
    message: string;
  }) => {
    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      studentName: payload.studentName,
      rating: payload.rating,
      message: payload.message,
      createdAt: Date.now(),
      isDemo: false,
    };

    const updated = [entry, ...feedback];
    setFeedback(updated);
    const saved = saveFeedback(updated);
    if (!saved) {
      showToast('error', t.common.errorStorage);
      return;
    }
    showToast('success', t.feedback.successToast);
  };

  const handleResetDemoData = () => {
    const restored = resetAllDemoData();
    setItems(restored.items);
    setClaims(restored.claims);
    setFeedback(restored.feedback);
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('newest');
    setDetailsItem(null);
    setClaimItem(null);
    showToast('info', t.about.resetSuccessToast);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#14181F] dark:bg-[#14171C] dark:text-[#F1F3F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#1D4ED8] focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-white focus:shadow-md"
      >
        Skip to content
      </a>
      <ScrollProgressBar />
      <Navbar
        t={t}
        theme={theme}
        language={language}
        onToggleTheme={handleToggleTheme}
        onChangeLanguage={setLanguage}
        onOpenReport={() => setReportOpen(true)}
      />

      <main id="main-content">
        <Hero
          t={t}
          f={f}
          searchQuery={searchQuery}
          totalItems={stats.total}
          availableItems={stats.available}
          claimedItems={stats.claimed}
          requestedItems={stats.requested}
          onSearchChange={setSearchQuery}
          onOpenReport={() => setReportOpen(true)}
        />

        <ItemsBoard
          t={t}
          language={language}
          items={filteredItems}
          totalCount={items.length}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortBy}
          onClearFilters={() => {
            setSearchQuery('');
            setSelectedCategory('All');
          }}
          onViewDetails={(item) => setDetailsItem(item)}
          onClaim={(item) => setClaimItem(item)}
          onOpenReport={() => setReportOpen(true)}
        />

        <CampusExplorer
          items={items}
          t={t}
          f={f.explorer}
          language={language}
          onViewDetails={(item) => setDetailsItem(item)}
          onClaim={(item) => setClaimItem(item)}
        />

        <MiniDetective
          items={items}
          t={t}
          f={f.detective}
          zoneNames={f.explorer.zoneNames}
          language={language}
          onViewDetails={(item) => setDetailsItem(item)}
          onClaim={(item) => setClaimItem(item)}
        />

        <ClaimTimeline
          claims={claims}
          f={f.timeline}
          onUpdateStage={handleUpdateClaimStage}
        />

        <HowItWorks t={t} />

        <AboutAndDemo
          t={t}
          userReportedCount={stats.userReported}
          claimsCount={claims.length}
          feedbackCount={feedback.length}
          onResetDemoData={handleResetDemoData}
        />

        <FeedbackSection
          t={t}
          entries={feedback}
          onSubmitFeedback={handleFeedbackSubmit}
        />
      </main>

      <Footer
        t={t}
        f={f}
        language={language}
        onChangeLanguage={setLanguage}
        onOpenReport={() => setReportOpen(true)}
      />

      {/* Modals */}
      <ReportItemModal
        open={reportOpen}
        t={t}
        onClose={() => setReportOpen(false)}
        onSubmit={handleReportSubmit}
      />

      <ItemDetailsModal
        item={detailsItem}
        t={t}
        language={language}
        onClose={() => setDetailsItem(null)}
        onClaim={(item) => setClaimItem(item)}
      />

      <ClaimItemModal
        item={claimItem}
        t={t}
        trackClaimLabel={f.navTracker}
        onClose={() => setClaimItem(null)}
        onSubmit={handleClaimSubmit}
      />

      <ToastContainer
        toasts={toasts}
        dismissLabel={t.common.dismissNotification}
        onDismiss={dismissToast}
      />
    </div>
  );
}
