const OBJ = {
    name: 'Ada Lovelace', 
    introduction: 'The first computer programmer.', 
    theme: { backgroundColor: '#222', color: '#eee' }   
}; // best practice -const data variable name always in Capital 

export default function BioComponent () {

    return <div style={OBJ.theme}>
        <h1>{OBJ.name}</h1>
        <p>{OBJ.introduction}</p>
    </div>
}