function SheetPreview({_id, name, aspects}) {
    return (<div className="campaign" onClick={() => window.location.href = `/sheet/${_id}`}>
        <h2>{name}</h2>
        <header>
            <span> {aspects.length > 0 && aspects[0].name} </span>
        </header>
    </div>)
}

export default SheetPreview