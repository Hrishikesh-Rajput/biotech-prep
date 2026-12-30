import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export async function loadJSON(key, fallback) {
  try {
    const v = await AsyncStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}
export async function saveJSON(key, value) {
  try { await AsyncStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function useBookmarks() {
  const [ids, setIds] = useState([]);
  useFocusEffect(useCallback(() => { loadJSON('bookmarks', []).then(setIds); }, []));
  const toggle = async (id) => {
    const cur = await loadJSON('bookmarks', []);
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    await saveJSON('bookmarks', next);
    setIds(next);
  };
  return { ids, toggle };
}

// Topics the reader has opened, used for the ticks and progress bars.
export async function markOpened(id) {
  const cur = await loadJSON('opened', []);
  if (!cur.includes(id)) await saveJSON('opened', [...cur, id]);
}
export function useOpened() {
  const [ids, setIds] = useState([]);
  useFocusEffect(useCallback(() => { loadJSON('opened', []).then(setIds); }, []));
  return ids;
}

// Best MCQ score for each unit quiz, saved once every question has been answered.
export async function saveScore(id, score, total) {
  const all = await loadJSON('quizScores', {});
  const best = Math.max(score, all[id]?.best ?? 0);
  await saveJSON('quizScores', { ...all, [id]: { best, total, last: score } });
}
export async function resetProgress() {
  await saveJSON('opened', []);
  await saveJSON('quizScores', {});
  await saveJSON('lastRead', null);
}
