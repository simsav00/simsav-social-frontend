import { icons as BoxIcons } from "virtual:boxicons-registry"

export default function InputField({ type = "text", id = null, icon = null, entries = null, ...props }) {
  if (!id) {
    throw new Error('Attribute "id" is mandatory.');
  }

  if (type === "select" && !entries)
    throw new Error('Attribute "entries" is mandatory when type is select.');

  const isField = ["text", "password", "file", "select", "textarea"].includes(type);

  const Icon = typeof icon === "string" ? BoxIcons[icon] || null : icon || null;


  return (
    <div
      className={
        isField  ? "mt-4 flex items-center rounded-md border-2 border-current p-1 opacity-60 transition-opacity focus-within:opacity-100"
                 : "mt-8"
      }
    >
      {Icon && (
        <label htmlFor={id} aria-hidden="true">
          <Icon className="w-6 h-6" pack="filled" />

        </label>
      )}

      {type === "textarea" ? (
        <textarea
          id={id}
          className="w-full border-none bg-transparent p-1 text-lg outline-none"
          {...props}
        />
      ) : type === "select" ? (
        <select
          id={id}
          className="mx-1 w-full text-lg"
          {...props}
        >
          {Object.entries(entries).map(([key, value]) => (
            <option key={key} value={key}>
              {value}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={id}
          className={
            type === "submit" ? "w-full rounded border-2 border-solid border-surface-3 bg-surface-2 p-2 transition-opacity hover:opacity-80"
                              : "w-full border-none bg-transparent p-1 text-lg outline-none"
          }
          {...props}
        />
      )}
    </div>
  );
}
