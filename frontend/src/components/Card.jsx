export default function Card({ title, description, image, action }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      {image ? (
        <img src={image} alt={title} className="w-full h-40 object-contain rounded-lg bg-slate-100" />
      ) : (
        <div className="w-full h-40 rounded-lg bg-teal-100" />
      )}
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
      {action}
    </div>
  )
}