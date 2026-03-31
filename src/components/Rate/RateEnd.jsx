import styles from './styles.module.css'

import ThankYouImage from '../../../images/illustration-thank-you.svg'

export default function RateEnd({ rate }) {
	return (
		<div className={styles.rateEndContainer}>
			<img className={styles.thankYouImage} src={ThankYouImage} alt="thank you image" />

			<span className={styles.resultRate}>
				You selected {rate || 1} out of 5
			</span>

			<h2 className={styles.title}>Thank you!</h2>

			<p className={styles.description}>
				We appreciate you taking the time to give a rating. If you ever need more support,
				don’t hesitate to get in touch!
			</p>
		</div>
	)
}
