// src/hooks/useCurriculum.js
import { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

export function useCurriculum() {
    const { api } = useAuth();
    const [options, setOptions] = useState(null);
    const [insight, setInsight] = useState(null);
    const [isStale, setIsStale] = useState(false);
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState('');

    const fetchOptions = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.get('/curriculum/options');
            setOptions(data.options);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load curriculum options.');
        } finally {
            setLoading(false);
        }
    }, [api]);

    const fetchInsight = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.get('/curriculum/insight');
            setInsight(data.insight);
            setIsStale(data.isStale || false);
        } catch (err) {
            if (err.response?.status !== 404) {
                setError(err.response?.data?.message || 'Failed to load insight.');
            }
            setInsight(null);
        } finally {
            setLoading(false);
        }
    }, [api]);

    const generateInsight = useCallback(async ({ universityCode, course, branch, year }) => {
        setGenerating(true);
        setError('');
        try {
            const { data } = await api.post('/curriculum/insight', { universityCode, course, branch, year });
            setInsight(data.insight);
            setIsStale(false);
            return data.insight;
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to generate insight.';
            setError(msg);
            throw new Error(msg);
        } finally {
            setGenerating(false);
        }
    }, [api]);

    return {
        options,
        insight,
        isStale,
        loading,
        generating,
        error,
        fetchOptions,
        fetchInsight,
        generateInsight,
        setError,
    };
}