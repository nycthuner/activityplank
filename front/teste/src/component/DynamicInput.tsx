
type DynamicInputType = {
    classname?: string,
    onChange ?: any,
    type?: 'text' | 'date' | 'number',
    placeholder?: string,
    id?:string
}

const DynamicInput = ({classname, onChange, type, id, placeholder}: DynamicInputType)=>{
    return(
        <input className={classname} onChange={onChange} type={type}
         placeholder={placeholder} id={id}/>
    )
}

export default DynamicInput