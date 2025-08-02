import { useCallback, useEffect, useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import api from '../../api/api';
import { useStoreContext } from '../../contextApi/ContextApi';
import Graph from './Graph';
import CustomizePopUp from './CustomizePopUp';
import { FaExternalLinkAlt, FaRegCalendarAlt } from 'react-icons/fa';
import { MdAnalytics, MdDelete, MdEdit, MdOutlineAdsClick } from 'react-icons/md';
import { IoCopy } from 'react-icons/io5';

export default function ShortenItem({
                                        originalUrl,
                                        shortUrl,
                                        clickCount,
                                        createdDate,
                                        refetch,
                                        startDate,
                                        endDate,
                                    }) {
    const { token } = useStoreContext();
    const [isCopied, setIsCopied] = useState(false);
    const [analyticToggle, setAnalyticToggle] = useState(false);
    const [loader, setLoader] = useState(false);
    const [selectedUrl, setSelectedUrl] = useState('');
    const [analyticsData, setAnalyticsData] = useState([]);
    const [customizePopUp, setCustomizePopUp] = useState(false);
    const [customizeTargetUrl, setCustomizeTargetUrl] = useState('');
    const navigate = useNavigate();

    const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
        /^https?:\/\//,
        ''
    );

    // --- Handlers (unchanged) ---
    const analyticsHandler = (shortUrl) => {
        if (!analyticToggle) setSelectedUrl(shortUrl);
        setAnalyticToggle(!analyticToggle);
    };

    const fetchMyShortUrl = useCallback(async () => {
        if (!selectedUrl || !startDate || !endDate) return;
        setLoader(true);
        try {
            const start = startDate.toISOString().split('T')[0] + 'T00:00:00';
            const end = endDate.toISOString().split('T')[0] + 'T23:59:59';
            const { data } = await api.get(
                `/api/urls/analytics/${selectedUrl}?startDate=${start}&endDate=${end}`,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        Authorization: 'Bearer ' + token,
                    },
                }
            );
            setAnalyticsData(data);
            setSelectedUrl('');
        } catch {
            navigate('/error');
        } finally {
            setLoader(false);
        }
    }, [selectedUrl, startDate, endDate, token]);

    const deleteHandler = async (shortUrl) => {
        try {
            await api.delete(`/api/urls/delete-url-mapping/${shortUrl}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: 'Bearer ' + token,
                },
            });
            toast.success('Short URL deleted successfully!');
            refetch();
        } catch {
            toast.error('Failed to delete short URL.');
        }
    };

    const handleCustomize = async (currentShortUrl) => {
        const customUrl = prompt('Enter your custom short URL:');
        if (!customUrl || customUrl.length > 15) {
            toast.error('Custom URL must be 15 characters or fewer');
            return;
        }
        try {
            await api.put(
                `/api/urls/customize-shortUrl/${encodeURIComponent(currentShortUrl)}`,
                { newShortUrl: customUrl },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        Authorization: 'Bearer ' + token,
                    },
                }
            );
            toast.success('Short URL updated!');
            refetch();
        } catch (error) {
            const status = error?.response?.status;
            const msg = error?.response?.data?.error || 'Something went wrong';
            if (status === 413) toast.error('URL is too long!');
            else if (status === 400 || status === 409) toast.error(msg);
            else toast.error('Failed to customize short URL');
        }
    };

    useEffect(() => {
        if (selectedUrl) fetchMyShortUrl();
    }, [selectedUrl, fetchMyShortUrl]);

    /* ---------- UI ---------- */
    return (
        <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-4 sm:p-6 transition-all duration-150">
            {/* Row 1 */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                        <Link
                            target="_blank"
                            className="text-teal-400 font-semibold text-base sm:text-lg"
                            to={import.meta.env.VITE_REACT_FRONT_END_URL + '/s/' + shortUrl}
                        >
                            {subDomain}/s/{shortUrl}
                        </Link>
                        <FaExternalLinkAlt className="text-teal-400 text-xs" />
                    </div>
                    <p className="text-gray-400 text-sm break-words">{originalUrl}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-300">
            <span className="flex items-center gap-1">
              <MdOutlineAdsClick className="text-cyan-400" />
                {clickCount} {clickCount === 1 ? 'Click' : 'Clicks'}
            </span>
                        <span className="flex items-center gap-1">
              <FaRegCalendarAlt className="text-gray-400" />
                            {dayjs(createdDate).format('MMM DD, YYYY')}
            </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 items-center">
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(
                                import.meta.env.VITE_REACT_FRONT_END_URL + '/s/' + shortUrl
                            );
                            toast.success('Link copied!');
                            setIsCopied(true);
                            setTimeout(() => setIsCopied(false), 1500);
                        }}
                        className="flex items-center gap-1 bg-gray-800 hover:bg-teal-600/40 border border-gray-700 px-3 py-1.5 rounded-md text-xs font-semibold text-teal-400 transition"
                    >
                        <IoCopy />
                        {isCopied ? 'Copied': 'Copy'}
                    </button>

                    <button
                        onClick={() => {
                            setCustomizeTargetUrl(shortUrl);
                            setCustomizePopUp(true);
                        }}
                        className="flex items-center gap-1 bg-gray-800 hover:bg-yellow-600/40 border border-gray-700 px-3 py-1.5 rounded-md text-xs font-semibold text-yellow-400 transition"
                    >
                        <MdEdit />
                        Customize
                    </button>

                    <button
                        onClick={() => analyticsHandler(shortUrl)}
                        className="flex items-center gap-1 bg-gray-800 hover:bg-green-600/40 border border-gray-700 px-3 py-1.5 rounded-md text-xs font-semibold text-green-400 transition"
                    >
                        <MdAnalytics />
                        Analytics
                    </button>

                    <button
                        onClick={() => deleteHandler(shortUrl)}
                        className="flex items-center gap-1 bg-gray-800 hover:bg-red-600/40 border border-gray-700 px-3 py-1.5 rounded-md text-xs font-semibold text-red-400 transition"
                    >
                        <MdDelete />
                        Delete
                    </button>
                </div>
            </div>

            {/* Analytics drawer */}
            {analyticToggle && (
                <div className="border-t border-gray-800 mt-4 pt-4">
                    {loader ? (
                        <div className="flex justify-center py-6">
                            <p className="text-gray-400">Loading analytics…</p>
                        </div>
                    ) : analyticsData.length === 0 ? (
                        <p className="text-center text-gray-400 py-6">
                            No analytics for this period.
                        </p>
                    ) : (
                        <div className="h-72">
                            <Graph graphData={analyticsData} />
                        </div>
                    )}
                </div>
            )}

            <CustomizePopUp
                open={customizePopUp}
                setOpen={setCustomizePopUp}
                shortUrl={customizeTargetUrl}
                refetch={refetch}
            />
        </div>
    );
}