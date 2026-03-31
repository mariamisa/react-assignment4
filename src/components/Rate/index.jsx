import React, { useState } from 'react'

import RateStart from './RateStart';
import RateEnd from './RateEnd';

import styles from './styles.module.css'

export default function Rate() {
	const [rate, setRate] = useState(0);
	const [isSubmit, setIsSubmit] = useState(false);

	const handelRate = (rate) => setRate(rate);
	const handelSubmit = () => setIsSubmit(true)

	return (
		<div className={styles.container}>
			{
				!isSubmit
					? <RateStart handelRate={handelRate} handelSubmit={handelSubmit} />
					: <RateEnd rate={rate} />
			}
		</div>
	)
}
