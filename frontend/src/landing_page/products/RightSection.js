import React from 'react';

function RightSection({
	imageURl,
	productName,
	productDescription,
	learnMore,
	
}) {
	return (
		<div className='container '>
			<div className='row p-5'>
				<div className='col-6 p-5 mt-5'>
					<h1>{productName}</h1>
					<p>{productDescription}</p>

					<div>
						
						<a href={learnMore} >Learn More<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
					</div>
					
				</div>

				{/* <div className='col-2'></div> */}

				<div className='col-6'>
					<img src={imageURl}/>
				</div>

				

				
			</div>
		</div>
	);
}

export default RightSection;