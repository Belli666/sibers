import classes from './Input.module.css'
let Input = (props)=>{
    return(
        <input className={classes.input} placeholder={props.placeholder} value={props.value} onChange={props.onChange} onInput={props.onInput} type={props.type}></input>
    )
}
export default Input