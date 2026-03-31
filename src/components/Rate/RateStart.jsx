import Button from '../Button'
import styles from './styles.module.css'

import StarIcon from '../../../images/icon-star.svg'
import { generateNumbers } from '../../utility'


export default function RateStart({ handelRate, handelSubmit }) {
	return (
		<>
			<div className={styles.starIconContainer}>
				<img className={styles.starIcon} src={StarIcon} alt='star icon' />
			</div>

			<h2 className={styles.title}>How did we do?</h2>

			<p className={styles.description}>Please let us know how we did with your support request. All feedback is appreciated
				to help us improve our offering!</p>

			<div className={styles.numbersContainer}>
				{generateNumbers(5).map(el => <Button key={el} text={el} handelCLick={() => handelRate(el)} className={styles['btn-circle']} />)}
			</div>

			<Button text="Submit" handelCLick={handelSubmit} className={styles['submit-btn']} />
		</>
	)
}
