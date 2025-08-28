import React from 'react';
import Signup from './Signup';
import OpenAccount from '../OpenAccount';
import LeftSection from './LeftSection';

function SignPage() {
	return (
		<>
			<Signup/>
			<LeftSection
				imageURl='media/images/signupPic.png'
				productName='Signup now'
				productDescription='Or track your existing application'
				tryDemo=''
				learnMore=''
				googlePlay=''
				appStore=''
			/>
			<OpenAccount/>
			

		</>
	);
}

export default SignPage;