function SearchBar({onChange , value}) {
    return(
        <div className="search">
            <label htmlFor="search">ابحث بالأسم او المنصب</label>
            <div className="search-row">
                <input
                    id="search"
                    type="search"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="باريستا أو مدير"
                />
            </div>
        </div>
    )
}

export default SearchBar