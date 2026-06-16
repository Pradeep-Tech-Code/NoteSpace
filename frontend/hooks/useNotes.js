"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { getAllNotes, searchNotes } from "../lib/api";

export function useNotes() {
  const [notes, setNotes]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);
  const [query, setQuery]   = useState("");

  const debounceRef = useRef(null);

  const fetchNotes = useCallback(async (searchQuery) => {
    setLoading(true);
    setError(null);
    try {
      const res = searchQuery.trim()
        ? await searchNotes(searchQuery)
        : await getAllNotes();
      setNotes(res);
    } catch (err) {
      setError(err.message || "Failed to load notes.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search query changes
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchNotes(query);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query, fetchNotes]);

  const refresh = useCallback(() => fetchNotes(query), [fetchNotes, query]);

  return {
    notes,
    loading,
    error,
    query,
    setQuery,
    refresh,
  };
}
