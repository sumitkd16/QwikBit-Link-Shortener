// src/components/ShortenPopUp.jsx
// React 19 + Tailwind v4 – replaces MUI Modal with native portal
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import CreateNewShorten from './CreateNewShorten';

export default function ShortenPopUp({ open, setOpen, refetch }) {
    useEffect(() => {
        if (!open) return;
        const handleEsc = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [open, setOpen]);

    if (!open) return null;

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={() => setOpen(false)}
        >
            <div onClick={(e) => e.stopPropagation()}>
                <CreateNewShorten setOpen={setOpen} refetch={refetch} />
            </div>
        </div>,
        document.body
    );
}


// import Box from '@mui/material/Box';
// import Typography from '@mui/material/Typography';
// import Modal from '@mui/material/Modal';
//
// import React from 'react'
// import CreateNewShorten from './CreateNewShorten';
//
// const ShortenPopUp = ({ open, setOpen, refetch}) => {
//
//     const handleClose = () => {
//         setOpen(false);
//     };
//
//     return (
//         <Modal
//             open={open}
//             onClose={handleClose}
//             aria-labelledby="modal-modal-title"
//             aria-describedby="modal-modal-description"
//         >
//             <div className='flex justify-center items-center h-full w-full'>
//                 <CreateNewShorten setOpen={setOpen} refetch={refetch} />
//             </div>
//             {/* <Box>
//           <Typography id="modal-modal-title" variant="h6" component="h2">
//             Text in a modal
//           </Typography>
//           <Typography id="modal-modal-description" sx={{ mt: 2 }}>
//             Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
//           </Typography>
//         </Box> */}
//         </Modal>
//     )
// }
//
// export default ShortenPopUp;



// import React from 'react';
// import CreateNewShorten from './CreateNewShorten';
//
// const ShortenPopUp = ({ open, setOpen, refetch }) => {
//     if (!open) return null;
//
//     return (
//         <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/40 backdrop-blur-sm">
//             <div className="w-full max-w-md mx-auto p-2">
//                 <CreateNewShorten setOpen={setOpen} refetch={refetch} />
//             </div>
//         </div>
//     );
// };
//
// export default ShortenPopUp;