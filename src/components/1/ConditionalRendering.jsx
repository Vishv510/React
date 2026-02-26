export default function ConditionalRend({name, isPacked}) {
    const fg = isPacked
    return (<div>
        <p>2<sup>nd</sup> point:</p>
        {(fg=== true) ? `✔ ${name}` : `${name}`} {/* to access js variable in html "{}" use " */}
        <br />
        <p>3<sup>th</sup> point:</p>
        {(fg=== true) ? <del >`✔ ${name}`</del> : `${name}`}
    </div>)
}