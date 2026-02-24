export default function EditTool(){
    function handleBoldClick(){
        alert("Making text bold!");
    }
    function handleItalicClick(){
        alert("Making text Italic!");
    }
    function handleSaveClick(){
        alert("Save the content!");
    }

    return (<div>
        <button onClick={handleBoldClick}>Bold Text</button> <br />
        <button onClick={handleItalicClick}>Italicize Text</button> <br />
        <button onClick={handleSaveClick}>Save Draft</button>
    </div>)
}