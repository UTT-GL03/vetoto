import { useParams } from "react-router";
import { useState, useEffect } from 'react'
import SheetPreview from "./SheetPreview.jsx";

function Campaign() {
    const { campaignId } = useParams();
    const [sheetList, setSheetList] = useState([]);
    const [nextBookmark, setNextBookmark] = useState()
    const [requestedBookmark, setRequestedBookmark] = useState()
    useEffect(() => {
        fetch('http://localhost:5984/vetoto-db/_find', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }, body: JSON.stringify({
                "selector": {
                    "campaign": Number(campaignId)
                },
                bookmark: requestedBookmark,
            })
        })
            .then(x => x.json())
            .then(data => {
                setSheetList([...sheetList, ...data.docs]);
                setNextBookmark(data.bookmark);
            })
    }, [campaignId, requestedBookmark])
    return (<div className="preview-grid">
        {sheetList.map((sheet, i) => (<SheetPreview {...sheet} key={i} />))}
        <button type="submit" onClick={ () => setRequestedBookmark(nextBookmark) }>
            Plus
        </button>
    </div>
    )
}

export default Campaign;