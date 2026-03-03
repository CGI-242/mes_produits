import { useState, useEffect, useCallback } from 'react';
import API_BASE from '../utils/api';

/**
 * Hook générique pour charger et sauvegarder des paramètres par type.
 * @param {string} type - Le type de paramètre (ex: 'general', 'securite', etc.)
 * @param {number|null} cabinetId - L'identifiant du cabinet
 * @param {*} defaultData - Les données par défaut si rien n'est enregistré
 * @returns {{ data, setData, loading, saving, save }}
 */
function useSettings(type, cabinetId, defaultData) {
  const [data, setData] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Charger les données au montage
  useEffect(() => {
    if (!cabinetId || !type) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    fetch(`${API_BASE}/api/settings/${type}?cabinet_id=${cabinetId}`)
      .then(r => r.json())
      .then(result => {
        if (!cancelled && result.data) {
          setData(result.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [type, cabinetId]);

  // Sauvegarder les données
  const save = useCallback(async (newData) => {
    if (!cabinetId || !type) return;

    const dataToSave = newData !== undefined ? newData : data;
    setSaving(true);

    try {
      const res = await fetch(`${API_BASE}/api/settings/${type}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cabinet_id: cabinetId, data: dataToSave }),
      });

      if (res.ok) {
        const result = await res.json();
        setData(result.data);
      }
    } catch {
      // silencieux
    } finally {
      setSaving(false);
    }
  }, [type, cabinetId, data]);

  return { data, setData, loading, saving, save };
}

export default useSettings;
