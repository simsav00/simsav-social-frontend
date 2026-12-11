import IconButton from "@features/shared/IconButton";

export default function Badge({ ...props }) {

    return(
        <IconButton
            as="div"
            {...props}
        />
    )
}