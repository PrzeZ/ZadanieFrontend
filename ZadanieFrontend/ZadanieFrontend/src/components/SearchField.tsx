import searchIcon from '../assets/searchIcon.svg'
import './SearchField.css'

function SearchField() {
    const handleSearchClick = () => {
        console.debug('Search icon pressed')
    }

    return (
        <div className="search-field">
            <input
                type="text"
                className="search-field__input"
                placeholder="Czego szukasz?"
                aria-label="Czego szukasz?"
            />
            <button
                type="button"
                className="search-field__button"
                onClick={handleSearchClick}
                aria-label="Szukaj"
            >
                <img src={searchIcon} alt="" />
            </button>
        </div>
    )
}

export default SearchField
