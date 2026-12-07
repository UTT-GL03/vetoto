import { useParams } from "react-router";
import { useState, useEffect } from 'react'
import SheetPreview from "./SheetPreview.jsx";

function Campaign() {
    const { campaignId } = useParams();
    const [sheetList, setSheetList] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5984/vetoto-db/_find', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }, body: JSON.stringify({
                "selector": {
                    "campaign": Number(campaignId)
                }
            })
        })
            .then(x => x.json())
            .then(data => {
                setSheetList(data.docs);
            })
    }, [campaignId])

    return (<div className="preview-grid">
        {sheetList.map((x, i) => (<SheetPreview {...x} key={i} />))}
    </div>)
}

export default Campaign;