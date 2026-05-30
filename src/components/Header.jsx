// Displays the platform title

function Header({ platformTitle }) {
    return(
        <header className="header">
            <h1 className="header-title">{platformTitle}</h1>
        </header>
    )
}

export default Header