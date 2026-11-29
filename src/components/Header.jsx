
function Header({title, count}) {
    return(
        <header className="header">
            <h1>{title}</h1>
            <p>
                مجموع اعضاء الشركة الوهمية: {count}
            </p>
        </header>
    )
}

export default Header