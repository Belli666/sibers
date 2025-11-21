import classes from './Button.module.css'

let Button = (props)=>{
    return(
        <button type={props.type} className={classes.btn} onClick={props.onClick}>{props.text}</button>
    )
}

export default Button