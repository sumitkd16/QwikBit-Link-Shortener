// src/components/DashboardLayout.jsx
// React 19 + Tailwind CSS v4 – “QwikBit Dark-Nebula 2.0”
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStoreContext } from '../../contextApi/ContextApi';
import { useFetchMyShortUrls, useFetchTotalClicks } from '../../hooks/useQuery';
import Graph from './Graph';
import ShortenPopUp from './ShortenPopUp';
import ShortenUrlList from './ShortenUrlList';
import Loader from '../Loader';
import { FaPlus } from 'react-icons/fa6';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dayjs from 'dayjs';

export default function DashboardLayout() {
    const { token } = useStoreContext();
    const navigate = useNavigate();

    /* ---------- Date & Time state ---------- */
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [startTime, setStartTime] = useState('00:00:00');
    const [endTime, setEndTime] = useState('23:59:59');
    const [shortenPopUp, setShortenPopUp] = useState(false);

    /* ---------- React-Query hooks ---------- */
    const {
        isLoading: loadingUrls,
        data: myShortenUrls = [],
        refetch: refetchShortUrls,
    } = useFetchMyShortUrls(token, () => navigate('/error'));

    const {
        isLoading: loadingClicks,
        data: totalClicks = [],
        refetch: refetchTotalClicks,
    } = useFetchTotalClicks(
        token,
        dayjs(startDate).format('YYYY-MM-DD'),
        dayjs(endDate).format('YYYY-MM-DD'),
        () => navigate('/error')
    );

    /* ---------- Helpers ---------- */
    const handleFilter = () => refetchTotalClicks();
    const sameDay =
        startDate.toISOString().split('T')[0] ===
        endDate.toISOString().split('T')[0];

    /* ---------- Render ---------- */
    if (loadingClicks) return <Loader />;

    return (
        <main className="bg-[#0a0c15] text-gray-200 min-h-screen px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">

                {/* ---------- Date Filter ---------- */}
                <section className="bg-gray-900/50 border border-gray-800/60 rounded-2xl p-6 space-y-4 shadow-2xl shadow-teal-900/5">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                        Filter Analytics
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                        <label className="flex flex-col text-sm">
                            <span className="mb-1 text-gray-300">Start Date</span>
                            <DatePicker
                                selected={startDate}
                                onChange={(date) => setStartDate(date)}
                                dateFormat="yyyy-MM-dd"
                                className="bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-2 focus:border-teal-500 outline-none transition-colors"
                            />
                        </label>

                        <label className="flex flex-col text-sm">
                            <span className="mb-1 text-gray-300">End Date</span>
                            <DatePicker
                                selected={endDate}
                                onChange={(date) => setEndDate(date)}
                                dateFormat="yyyy-MM-dd"
                                className="bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-2 focus:border-teal-500 outline-none transition-colors"
                            />
                        </label>

                        {sameDay && (
                            <>
                                <label className="flex flex-col text-sm">
                                    <span className="mb-1 text-gray-300">Start Time</span>
                                    <input
                                        type="time"
                                        className="bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-2 focus:border-teal-500 outline-none transition-colors"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    />
                                </label>

                                <label className="flex flex-col text-sm">
                                    <span className="mb-1 text-gray-300">End Time</span>
                                    <input
                                        type="time"
                                        className="bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-2 focus:border-teal-500 outline-none transition-colors"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    />
                                </label>
                            </>
                        )}

                        <button
                            onClick={handleFilter}
                            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold rounded-lg px-4 py-2 transition-all duration-300 shadow-lg shadow-teal-900/20"
                        >
                            Filter
                        </button>
                    </div>
                </section>

                {/* ---------- Analytics Graph ---------- */}
                <section className="bg-gray-900/50 border border-gray-800/60 rounded-2xl p-6 shadow-2xl shadow-teal-900/5">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                        Click Analytics Over Time
                    </h3>

                    {totalClicks.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-400 text-lg">
                                No data for this period. Share your short links to see engagement.
                            </p>
                        </div>
                    ) : (
                        <div className="h-[380px] w-full rounded-lg overflow-hidden">
                            <Graph graphData={totalClicks} />
                        </div>
                    )}
                </section>

                {/* ---------- Manage Links ---------- */}
                <section className="bg-gray-900/50 border border-gray-800/60 rounded-2xl p-6 shadow-2xl shadow-teal-900/5">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                            Manage Links
                        </h2>

                        <button
                            onClick={() => setShortenPopUp(true)}
                            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold rounded-full px-5 py-2.5 flex items-center gap-2 transition-all duration-300 mt-4 sm:mt-0 shadow-lg shadow-teal-900/20"
                        >
                            <FaPlus />
                            Create Short URL
                        </button>
                    </div>

                    {loadingUrls ? (
                        <Loader />
                    ) : myShortenUrls.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-400 text-lg">
                                You haven’t created any short links yet.
                            </p>
                        </div>
                    ) : (
                        <ShortenUrlList
                            data={myShortenUrls}
                            refetch={refetchShortUrls}
                            startDate={startDate}
                            endDate={endDate}
                        />
                    )}
                </section>

                <ShortenPopUp
                    open={shortenPopUp}
                    setOpen={setShortenPopUp}
                    refetch={refetchShortUrls}
                />
            </div>
        </main>
    );
}