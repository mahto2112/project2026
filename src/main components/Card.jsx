const Card2 = ({ children, id, className, style, onClick }) => {

    return (
        <div
            id={id}
            className={className}
            style={style}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

export default Card2;