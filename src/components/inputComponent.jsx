function InputComponent({title, inputType, id, value, onChange=() =>{}}) {
    return (
        <div className="fully-centered">
            <h2>{title}</h2>
            <input type={inputType} name={id} id={id} value={value} onChange={onChange}/>
        </div>
    )
}

export default InputComponent