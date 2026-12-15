const Heading = ({ children, id, className, style }) => {
    return (
        <h1 id={id} className={className} style={style}>
            {children}
        </h1>
    );
};

export default Heading;