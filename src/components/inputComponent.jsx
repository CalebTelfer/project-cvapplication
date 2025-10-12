function InputComponent({title, inputType, id}) {
    return (
        <div className="fully-centered">
            <h2>{title}</h2>
            <input type={inputType} name={id} id={id} />
        </div>
    )
}

export default InputComponent