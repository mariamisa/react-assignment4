import styles from './styles.module.css'

export default function Button({ text, handelCLick, ...rest }) {
	return (
		<button text={text} onClick={handelCLick} className={styles.btn} {...rest}>{text}</button>
	)
}