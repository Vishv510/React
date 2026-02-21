export default function BioComponent () {
    const obj = {
        name: 'Ada Lovelace', 
        introduction: 'The first computer programmer.', 
        theme: { backgroundColor: '#222', color: '#eee' }   
    }

    return <div style={obj.theme}>
        <h1>{obj.name}</h1>
        <p>{obj.introduction}</p>
    </div>
}