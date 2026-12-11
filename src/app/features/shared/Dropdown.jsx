
export default function DropDown({ entries, className, ...props }) {

    return(

        <select className="bg-surface-2 p-1 border-2 border-solid border-surface-3 rounded-md" {...props}>
            {entries?.map((entry) => (
                <option key={entry?.value} value={entry?.value}>{entry?.name}</option>
            ))}
        </select>

    )
}