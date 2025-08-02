// import React from 'react';
// import ShortenItem from './ShortenItem';
//
// const ShortenUrlList = ({ data, refetch, startDate, endDate }) => {
//     return (
//         <div className="my-6 space-y-4">
//             {data.map((item) => (
//                 <ShortenItem
//                     key={item.id}
//                     {...item}
//                     refetch={refetch}
//                     startDate={startDate}
//                     endDate={endDate}
//                 />
//             ))}
//         </div>
//     );
// };
//
// export default ShortenUrlList;
//


// src/components/ShortenUrlList.jsx
// React 19 + Tailwind v4 – glassy list that slots seamlessly into DashboardLayout

import ShortenItem from './ShortenItem';

export default function ShortenUrlList({ data, refetch, startDate, endDate }) {
    return (
        <div className="mt-6">
            {data.length === 0 ? (
                <p className="text-center text-gray-400 py-8">
                    No short links yet. Create one above to get started.
                </p>
            ) : (
                <div className="space-y-3">
                    {data.map((item) => (
                        <ShortenItem
                            key={item.id}
                            {...item}
                            refetch={refetch}
                            startDate={startDate}
                            endDate={endDate}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
