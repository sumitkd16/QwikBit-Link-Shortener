// src/hooks/useQuery.js
// React-Query 5 (TanStack) – compatible with your backend
import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

export const useFetchMyShortUrls = (token, onError) => {
    return useQuery({
        queryKey: ['my-shortenurls'],
        queryFn: async () =>
            api.get('/api/urls/myUrls', {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: 'Bearer ' + token,
                },
            }),
        select: (res) =>
            res.data.sort(
                (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
            ),
        staleTime: 5000,
        onError,
    });
};

export const useFetchTotalClicks = (token, startDate, endDate, onError) => {
    return useQuery({
        queryKey: ['url-totalClick', startDate, endDate],
        queryFn: async () =>
            api.get('/api/urls/totalClicks', {
                params: { startDate, endDate },
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: 'Bearer ' + token,
                },
            }),
        select: (res) =>
            Object.keys(res.data).map((key) => ({
                clickDate: key,
                count: res.data[key],
            })),
        staleTime: 5000,
        onError,
    });
};

export const useFetchClicksByDateTime = (
    token,
    startDateTime,
    endDateTime,
    onError
) => {
    return useQuery({
        queryKey: ['url-clicks-by-datetime', startDateTime, endDateTime],
        queryFn: async () =>
            api.get('/api/urls/totalclicksByDateTime', {
                params: { startDateTime, endDateTime },
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: 'Bearer ' + token,
                },
            }),
        select: (res) =>
            Object.keys(res.data).map((key) => ({
                clickDateTime: key,
                count: res.data[key],
            })),
        staleTime: 5000,
        onError,
    });
};