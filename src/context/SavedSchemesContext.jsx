import React, { createContext, useContext, useState, useEffect } from 'react';

const SavedSchemesContext = createContext();

export function SavedSchemesProvider({ children }) {
  // Saved Schemes list (array of scheme IDs)
  const [savedSchemeIds, setSavedSchemeIds] = useState(() => {
    try {
      const stored = localStorage.getItem('sarkar_saathi_saved_schemes');
      return stored ? JSON.parse(stored) : ['pm-kisan', 'ayushman-bharat'];
    } catch {
      return ['pm-kisan', 'ayushman-bharat'];
    }
  });

  // Saved Eligibility assessments
  const [eligibilityHistory, setEligibilityHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('sarkar_saathi_eligibility_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Saved Document Checklist status per scheme: { [schemeId]: { [docId]: 'available' | 'missing' } }
  const [documentChecklistState, setDocumentChecklistState] = useState(() => {
    try {
      const stored = localStorage.getItem('sarkar_saathi_doc_checklists');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // User Profile
  const [citizenProfile, setCitizenProfile] = useState(() => {
    try {
      const stored = localStorage.getItem('sarkar_saathi_citizen_profile');
      return stored ? JSON.parse(stored) : {
        name: 'राम कुमार शर्मा',
        state: 'Uttar Pradesh',
        district: 'Varanasi',
        occupation: 'Farmer',
        age: 48,
        gender: 'Male',
        category: 'OBC',
        annualIncome: '120000',
        hasLand: true,
        hasKutchaHouse: false
      };
    } catch {
      return {
        name: '',
        state: 'All India',
        district: '',
        occupation: '',
        age: '',
        gender: '',
        category: '',
        annualIncome: '',
        hasLand: false,
        hasKutchaHouse: false
      };
    }
  });

  // Persist saved schemes
  useEffect(() => {
    try {
      localStorage.setItem('sarkar_saathi_saved_schemes', JSON.stringify(savedSchemeIds));
    } catch (e) {
      console.error('Failed to save schemes to localStorage', e);
    }
  }, [savedSchemeIds]);

  // Persist eligibility history
  useEffect(() => {
    try {
      localStorage.setItem('sarkar_saathi_eligibility_history', JSON.stringify(eligibilityHistory));
    } catch (e) {
      console.error('Failed to save eligibility history', e);
    }
  }, [eligibilityHistory]);

  // Persist document checklists
  useEffect(() => {
    try {
      localStorage.setItem('sarkar_saathi_doc_checklists', JSON.stringify(documentChecklistState));
    } catch (e) {
      console.error('Failed to save doc checklists', e);
    }
  }, [documentChecklistState]);

  // Persist citizen profile
  useEffect(() => {
    try {
      localStorage.setItem('sarkar_saathi_citizen_profile', JSON.stringify(citizenProfile));
    } catch (e) {
      console.error('Failed to save profile', e);
    }
  }, [citizenProfile]);

  const toggleSaveScheme = (schemeId) => {
    setSavedSchemeIds(prev => {
      if (prev.includes(schemeId)) {
        return prev.filter(id => id !== schemeId);
      } else {
        return [...prev, schemeId];
      }
    });
  };

  const isSchemeSaved = (schemeId) => {
    return savedSchemeIds.includes(schemeId);
  };

  const saveEligibilityRecord = (record) => {
    setEligibilityHistory(prev => [
      { id: Date.now().toString(), timestamp: new Date().toISOString(), ...record },
      ...prev.slice(0, 19) // keep last 20 checks
    ]);
  };

  const updateDocumentStatus = (schemeId, docId, status) => {
    setDocumentChecklistState(prev => ({
      ...prev,
      [schemeId]: {
        ...(prev[schemeId] || {}),
        [docId]: status
      }
    }));
  };

  const getSchemeDocStatus = (schemeId, docId) => {
    return documentChecklistState[schemeId]?.[docId] || 'unmarked';
  };

  const updateProfile = (fields) => {
    setCitizenProfile(prev => ({ ...prev, ...fields }));
  };

  return (
    <SavedSchemesContext.Provider value={{
      savedSchemeIds,
      toggleSaveScheme,
      isSchemeSaved,
      eligibilityHistory,
      saveEligibilityRecord,
      documentChecklistState,
      updateDocumentStatus,
      getSchemeDocStatus,
      citizenProfile,
      updateProfile
    }}>
      {children}
    </SavedSchemesContext.Provider>
  );
}

export function useSavedSchemes() {
  const context = useContext(SavedSchemesContext);
  if (!context) {
    throw new Error('useSavedSchemes must be used within a SavedSchemesProvider');
  }
  return context;
}
