export type StyledButtonProps = {
    handleClick : (e: React.MouseEvent<HTMLButtonElement>) => void,
    children : React.ReactNode,
    styles: React.CSSProperties
}