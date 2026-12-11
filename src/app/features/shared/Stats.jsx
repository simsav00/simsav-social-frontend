
export default function Stats({ entries, ...props }) {

    return(
        <dl className="flex divide-surface divide-x-2" {...props}>
            {entries?.map(({ name, value }) => (
                <div className="flex flex-col-reverse items-center md:px-6 px-3" key={name}>
                    <dt className="opacity-60 text-xs md:text-base uppercase">{name}</dt>
                    <dd className="text-xl font-semibold uppercase">{value}</dd> 
                </div>
            ))}
        </dl>
    )
}