import React from 'react';

function LeftSection({
	imageURl,
	productName,
	productDescription,
	tryDemo,
	learnMore,
	googlePlay,
	appStore,
}) {
	return (
		<div className='container '>
			<div className='row p-5'>
				<div className='col-4 p-5'>
					<img src={imageURl}/>
				</div>
				<div className='col-2'></div>
				<div className='col-6 p-5 mt-5'>
					<h1>{productName}</h1>
					<p>{productDescription}</p>


					<div>
						<a href={tryDemo}>Try Demo<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
						<a href={learnMore} style={{marginLeft:"30px"}}>Learn More<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
					</div>
					<div className='mt-3'>
						<a href={googlePlay}><img src='media/images/googlePlayBadge.svg'/></a>
						<a href={appStore}><img src='media/images/appstoreBadge.svg'/></a>
					</div>
					
				</div>
			</div>
		</div>
	);
}

export default LeftSection;