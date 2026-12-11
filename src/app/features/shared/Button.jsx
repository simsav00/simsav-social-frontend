import IconButton from "@features/shared/IconButton";

export default function Button({ ...props }) {

    return(
        <IconButton
            type="button"
            as="button"
            {...props}
        />
    )
}