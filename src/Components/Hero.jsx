import React from "react";
import zomato from '../assets/Zomato.png'
import swiggy from '../assets/swiggy.png'
import Kfc from '../assets/kfc_img.png'
function hero(){
    return(
        <div className="hero-con">
            <div className="info">
                <h1>Teast the best kfc Chicken</h1>
                <p>
                    leverage high-quality imagery of
                     crispy, iconic chicken to evoke hunger,
                      often focusing on the "Finger Lickin'
                       Good" tagline, the secret recipe, 
                       and, in 2025, surreal, entertaining
                        campaigns. Marketing strategies 
                        highlight shared"finger-lickin'"
                         moments, the famous bucket, and
                          menu variety like Krunch burgers, 
                          targeting young adults with bold
                           visuals and Wednesday offers
                </p>
                <div className="click1">
                    <button className="btn">Odrer now</button>
                    <button className="btn1">Kfc chicken</button>
                </div>
                <div className="social">
                    <p>Available on</p>
                    <img src={zomato} alt="" />
                    <img src={swiggy} alt="" />
                </div>
            </div>
            <div className="img">
                <img src={Kfc} alt="" />
            </div>
        </div>
    )
}
export default hero;