// client/src/components/Card.jsx
export default function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 shadow-md ${className}`}>
      {title && <div className="mb-3 flex items-center justify-between">
        <h3 className="text-white text-lg font-semibold">{title}</h3>
      </div>}
      <div className="text-slate-300">{children}</div>
    </div>
  );
}
