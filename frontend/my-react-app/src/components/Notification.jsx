import { useCart } from '../context/CartContext';

export default function Notification() {
  const { notification, hideNotification } = useCart();

  if (!notification.visible) return null;

  const isSuccess = notification.type === 'success';
  const isError = notification.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 transition-all duration-300 transform translate-y-0">
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl text-white ${
          isSuccess
            ? 'bg-success'
            : isError
            ? 'bg-red-600'
            : 'bg-navy'
        }`}
      >
        {isSuccess && (
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        )}
        {!isSuccess && !isError && (
          <svg className="w-5 h-5 flex-shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        {isError && (
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
        <span className="text-sm font-medium pr-2">{notification.message}</span>
        <button
          onClick={hideNotification}
          className="ml-auto text-white/80 hover:text-white text-lg font-bold leading-none p-1"
          aria-label="Close notification"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
