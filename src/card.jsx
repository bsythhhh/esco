import './Card.css'

function Card(){
    return (
        <>
          <section id="place">
        <div className="container">
            <div className="summary">
                <p>Popular destination ------------</p>
                <h1>Top  <span> places </span><br /> to Explore</h1>
                <p>uncover the most loved destinations <br />accross the globe
                </p>
                <button>View all Places</button>
            </div>
            <div className="images">
                <div className="img1">
                    <p className='top'>kerala india</p>
                    <h2>Blackwaters Bliss</h2>
                    <p>★4.9(12k+)</p>
                </div>
                 <div className="img2">
                    <p className='top'>himalayas,india</p>
                    <h2>snowy escape</h2>
                    <p>★4.8(9k+)</p>
                </div>
                 <div className="img3">
                    <p className='top'>paris,france</p>
                    <h2>City of Lights</h2>
                    <p>★4.8(11k+)</p>
                </div>
                 <div className="img4">
                    <p className='top'>maldivies</p>
                    <h2>ocean paradise</h2>
                    <p>★4.9(8k+)</p>
                </div>
            </div>
        </div>

  </section>
  <section id='footer'>
<div className="main1">
    <div className="container">
        <h1>✈︎</h1>
        <h3>Ready for your next adventure ?</h3>
    </div>
    <div className="btn3">
        <button>start planning➡</button>
    </div>
</div>


  </section>
  
  
  </>
    )
}
export default Card