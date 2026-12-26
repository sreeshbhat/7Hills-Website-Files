import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { initialSiteData } from '../data/initialSiteData';

const CMSContext = createContext();

const STORAGE_KEY = '7hills_site_data_v1';
const DRAFT_KEY = '7hills_draft_data_v1';
const MEDIA_KEY = '7hills_media_library_v1';
const AUTH_KEY = '7hills_admin_auth_v1';
const CREDENTIALS_KEY = '7hills_admin_credentials_v1';

const defaultMediaLibrary = [
  { id: 'm-1', name: 'Logo.jpeg', url: '/Logo.jpeg', isDefault: true },
  { id: 'm-before-1', name: 'before-brick and microtexture.jpg', url: '/images/7hills/before-brick%20and%20microtexture.jpg', isDefault: true },
  { id: 'm-before-2', name: 'stonecrete-pebble-before.jpg', url: '/images/7hills/stonecrete-pebble-before.jpg', isDefault: true },
  { id: 'm-after-1', name: 'stonecrete-after.jpg', url: '/images/7hills/stonecrete-after.jpg', isDefault: true },
  { id: 'm-2', name: 'Stone Crete Wall Plaster 1', url: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg', isDefault: true },
  { id: 'm-3', name: 'Stone Crete Wall Plaster 2', url: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg', isDefault: true },
  { id: 'm-4', name: 'Stone Crete Wall Plaster 3', url: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%203.jpeg', isDefault: true },
  { id: 'm-5', name: 'Stone Crete Wall Plaster 4', url: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg', isDefault: true },
  { id: 'm-6', name: 'Pebble Crete ASF2', url: '/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg', isDefault: true },
  { id: 'm-7', name: 'Pebble Crete ASF3', url: '/images/7hills/Selected%20Pebble%20Flooring/ASF3.jpeg', isDefault: true },
  { id: 'm-8', name: 'Brick Texture 1', url: '/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg', isDefault: true },
  { id: 'm-9', name: 'Brick Texture 2', url: '/images/7hills/Bric%20Texture/Bric%20Texture%202.jpeg', isDefault: true },
  { id: 'm-10', name: 'Micro Concrete Selected', url: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg', isDefault: true },
  { id: 'm-11', name: 'Concrete Texture C21', url: '/images/7hills/Selected%20Concrete%20Texture/C21.jpeg', isDefault: true },
  { id: 'm-12', name: 'Concrete Texture C22', url: '/images/7hills/Selected%20Concrete%20Texture/C22.jpeg', isDefault: true },
  { id: 'm-13', name: 'Granules Finish', url: '/images/7hills/Granules_.jpg', isDefault: true },
  { id: 'm-14', name: 'Stonecrete Walkway 1', url: '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_1_HD.webp', isDefault: true },
  { id: 'm-15', name: 'Stonecrete Walkway 2', url: '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_2_HD.webp', isDefault: true },
  { id: 'm-16', name: 'Before Wall', url: '/images/before_wall.png', isDefault: true },
  { id: 'm-17', name: 'After Wall', url: '/images/after_wall.png', isDefault: true },
  { id: 'm-18', name: 'Craftsman Prep', url: '/images/craftsman_prep.png', isDefault: true },
  { id: 'm-19', name: 'Hero Concrete', url: '/images/hero_concrete.png', isDefault: true },
  { id: 'm-20', name: 'Texture Collage', url: '/images/texture_collage.png', isDefault: true },
  { id: 'm-21', name: 'Granules Closeup', url: '/images/granules_closeup.png', isDefault: true }
];

const defaultCredentials = {
  email: 'admin@7hills.com',
  password: 'admin123'
};

function safeSetLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn(`[7Hills CMS] LocalStorage save skipped for ${key}:`, e.message);
    return false;
  }
}

function mergeSiteData(parsed) {
  if (!parsed || typeof parsed !== 'object') return initialSiteData;

  const migratedProducts = Array.isArray(parsed.products)
    ? parsed.products.map((p) => (p?.id === 'micro-concrete' ? { ...p, id: 'micro-cement' } : p))
    : initialSiteData.products;

  const migratedHero = Array.isArray(parsed.heroSlider)
    ? parsed.heroSlider.map((s) =>
        s?.primaryBtnLink === '/product/micro-concrete'
          ? { ...s, primaryBtnLink: '/product/micro-cement' }
          : s
      )
    : initialSiteData.heroSlider;

  return {
    ...initialSiteData,
    ...parsed,
    products: migratedProducts,
    heroSlider: migratedHero,
    global: {
      ...initialSiteData.global,
      ...(parsed.global || {})
    },
    beforeAfter: {
      ...initialSiteData.beforeAfter,
      ...(parsed.beforeAfter || {}),
      items: (parsed.beforeAfter?.items && parsed.beforeAfter.items.length > 0)
        ? parsed.beforeAfter.items
        : initialSiteData.beforeAfter.items
    },
    sectionVisibility: {
      ...initialSiteData.sectionVisibility,
      ...(parsed.sectionVisibility || {})
    },
    seo: {
      ...initialSiteData.seo,
      ...(parsed.seo || {})
    },
    aboutPage: {
      ...initialSiteData.aboutPage,
      ...(parsed.aboutPage || {})
    },
    contactPage: {
      ...initialSiteData.contactPage,
      ...(parsed.contactPage || {})
    }
  };
}

function mergeMediaLibraries(serverItems) {
  const map = new Map();
  const addUnique = (item) => {
    if (item && item.url && !map.has(item.url)) {
      map.set(item.url, item);
    }
  };
  if (Array.isArray(serverItems)) {
    serverItems.forEach(addUnique);
  }
  defaultMediaLibrary.forEach(addUnique);
  return Array.from(map.values());
}

export const CMSProvider = ({ children }) => {
  // 1. Published Site Data State
  const [siteData, setSiteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeSiteData(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to parse saved site data', e);
    }
    return initialSiteData;
  });

  // 2. Draft Data State (Editable in Admin Dashboard & Live Preview)
  const [draftData, setDraftData] = useState(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_KEY);
      if (savedDraft) {
        return mergeSiteData(JSON.parse(savedDraft));
      }
    } catch (e) {}
    return siteData;
  });

  // 3. Media Library State
  const [mediaLibrary, setMediaLibrary] = useState(() => {
    try {
      const savedMedia = localStorage.getItem(MEDIA_KEY);
      if (savedMedia) {
        return mergeMediaLibraries(JSON.parse(savedMedia));
      }
    } catch (e) {}
    return defaultMediaLibrary;
  });

  const initialPublishedRef = useRef(JSON.stringify(siteData));

  // Fetch authoritative published CMS data & media library from backend server on mount
  useEffect(() => {
    let active = true;
    fetch('/api/cms')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.success) return;

        if (payload.siteData) {
          const mergedServer = mergeSiteData(payload.siteData);
          setSiteData(mergedServer);
          safeSetLocalStorage(STORAGE_KEY, mergedServer);

          // Update draftData if there are no pending local edits compared to previous published state
          setDraftData((prevDraft) => {
            const hasLocalPending = JSON.stringify(prevDraft) !== initialPublishedRef.current;
            initialPublishedRef.current = JSON.stringify(mergedServer);
            if (!hasLocalPending) {
              safeSetLocalStorage(DRAFT_KEY, mergedServer);
              return mergedServer;
            }
            return prevDraft;
          });
        }

        if (Array.isArray(payload.mediaLibrary)) {
          const mergedMedia = mergeMediaLibraries(payload.mediaLibrary);
          setMediaLibrary(mergedMedia);
          safeSetLocalStorage(MEDIA_KEY, mergedMedia);
        }
      })
      .catch((err) => {
        console.warn('[7Hills CMS] Using local cached data (server sync unavailable):', err.message);
      });

    return () => {
      active = false;
    };
  }, []);

  // Listen for cross-tab/iframe storage updates so Admin live preview stays synced
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setSiteData(mergeSiteData(JSON.parse(e.newValue)));
        } catch (_) {}
      }
      if (e.key === MEDIA_KEY && e.newValue) {
        try {
          setMediaLibrary(mergeMediaLibraries(JSON.parse(e.newValue)));
        } catch (_) {}
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Save mediaLibrary to localStorage safely
  useEffect(() => {
    safeSetLocalStorage(MEDIA_KEY, mediaLibrary);
  }, [mediaLibrary]);

  // Check if draft has unsaved changes compared to published siteData
  const hasUnsavedChanges = JSON.stringify(draftData) !== JSON.stringify(siteData);

  // 4. Auth State
  const [user, setUser] = useState(() => {
    try {
      const savedAuth = localStorage.getItem(AUTH_KEY);
      if (savedAuth) {
        return JSON.parse(savedAuth);
      }
    } catch (e) {
      console.error('Failed to parse saved auth', e);
    }
    return null;
  });

  // Save draftData changes to LocalStorage safely
  useEffect(() => {
    safeSetLocalStorage(DRAFT_KEY, draftData);
    window.dispatchEvent(new Event('cms_draft_updated'));
  }, [draftData]);

  // Add media item to library & persist to server
  const addMedia = (item) => {
    const newItem = {
      id: `media-${Date.now()}`,
      name: item.name || 'Uploaded Image',
      url: item.url,
      isDefault: false,
      uploadedAt: new Date().toISOString()
    };
    setMediaLibrary((prev) => {
      const next = [newItem, ...prev.filter((m) => m.url !== newItem.url)];
      fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mediaLibrary: next })
      }).catch(() => {});
      return next;
    });
    return newItem;
  };

  // Delete media item from library & server
  const deleteMedia = (id) => {
    setMediaLibrary((prev) => {
      const target = prev.find((m) => m.id === id || m.url === id);
      if (target?.url && target.url.startsWith('/uploads/')) {
        fetch(`/api/upload?url=${encodeURIComponent(target.url)}`, {
          method: 'DELETE'
        }).catch(() => {});
      }
      const next = prev.filter((m) => m.id !== id && m.url !== id);
      fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mediaLibrary: next })
      }).catch(() => {});
      return next;
    });
  };

  // Deep update draft helper (e.g. "global.companyName", value)
  const updateDraftField = (path, value) => {
    setDraftData((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const keys = Array.isArray(path) ? path : path.split('.');
      let current = copy;
      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        if (!current[k]) current[k] = {};
        current = current[k];
      }
      current[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  // Full draft update
  const setFullDraft = (newData) => {
    setDraftData(newData);
  };

  // PUBLISH DRAFT TO LIVE SITE (saves to server + localStorage)
  const publishChanges = async () => {
    try {
      let serverSaved = false;
      try {
        const res = await fetch('/api/cms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            siteData: draftData,
            mediaLibrary
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.success) {
            serverSaved = true;
          }
        }
      } catch (serverErr) {
        console.warn('[7Hills CMS] Server publish failed, falling back to browser storage:', serverErr.message);
      }

      setSiteData(draftData);
      initialPublishedRef.current = JSON.stringify(draftData);
      safeSetLocalStorage(STORAGE_KEY, draftData);
      window.dispatchEvent(new Event('cms_published_updated'));

      return {
        success: true,
        serverSaved,
        message: serverSaved
          ? 'Changes saved & published live for all visitors!'
          : 'Changes saved locally in browser (server endpoint unavailable).'
      };
    } catch (e) {
      return { success: false, message: 'Publish failed: ' + e.message };
    }
  };

  // DISCARD UNSAVED DRAFT CHANGES
  const discardDraft = () => {
    setDraftData(siteData);
    safeSetLocalStorage(DRAFT_KEY, siteData);
  };

  // Reset to original initialSiteData
  const resetToDefaults = async () => {
    setSiteData(initialSiteData);
    setDraftData(initialSiteData);
    setMediaLibrary(defaultMediaLibrary);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(MEDIA_KEY);
    try {
      await fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siteData: initialSiteData,
          mediaLibrary: defaultMediaLibrary
        })
      });
    } catch (_) {}
  };

  // Export JSON file
  const exportJSON = () => {
    const exportObj = {
      siteData: draftData,
      mediaLibrary
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportObj, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `7hills_siteData_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON file
  const importJSON = (jsonData) => {
    try {
      const parsed = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      if (parsed) {
        if (parsed.siteData) {
          setDraftData(mergeSiteData(parsed.siteData));
          if (parsed.mediaLibrary) setMediaLibrary(mergeMediaLibraries(parsed.mediaLibrary));
        } else if (typeof parsed === 'object') {
          setDraftData(mergeSiteData(parsed));
        }
        return { success: true, message: 'Data imported into draft! Click Save & Publish Changes to go live.' };
      }
    } catch (e) {
      return { success: false, message: 'Invalid JSON format: ' + e.message };
    }
    return { success: false, message: 'Import failed. Invalid data structure.' };
  };

  // Login handler
  const login = (email, password) => {
    let savedCreds = defaultCredentials;
    try {
      const stored = localStorage.getItem(CREDENTIALS_KEY);
      if (stored) {
        savedCreds = JSON.parse(stored);
      }
    } catch (e) {}

    if (email.trim().toLowerCase() === savedCreds.email.toLowerCase() && password === savedCreds.password) {
      const sessionUser = { email: savedCreds.email, role: 'admin', loggedInAt: new Date().toISOString() };
      setUser(sessionUser);
      safeSetLocalStorage(AUTH_KEY, sessionUser);
      return { success: true };
    }
    return { success: false, message: 'Invalid email address or password.' };
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  // Update Credentials
  const updateCredentials = (newEmail, newPassword) => {
    const creds = { email: newEmail, password: newPassword };
    safeSetLocalStorage(CREDENTIALS_KEY, creds);
    if (user) {
      setUser((prev) => ({ ...prev, email: newEmail }));
    }
    return { success: true, message: 'Admin login credentials updated successfully!' };
  };

  return (
    <CMSContext.Provider
      value={{
        siteData,
        draftData,
        mediaLibrary,
        hasUnsavedChanges,
        updateDraftField,
        setFullDraft,
        addMedia,
        deleteMedia,
        publishChanges,
        discardDraft,
        resetToDefaults,
        exportJSON,
        importJSON,
        user,
        login,
        logout,
        updateCredentials
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
