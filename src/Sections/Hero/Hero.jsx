import "./Hero.css"
import heroImg from "../../assets/img/heroImg.jpg"

export default function Hero() {
  return (
    <div className="CP heroContainer">
        <div className="heroLeft">
            <p className="heroTitle">CEA – Smart Financial Sheet Management</p>
            <p className="heroDesc">Automate invoices, track inventory, and keep supplier and customer accounts perfectly organized.</p>
            {/* <a href="/" className="g-btn heroBtn" target="_blank">Try By Yourself</a> */}
        </div>
        <div className="heroRight rounded-xl overflow-hidden">
            <img src={heroImg} alt="" />
        </div>
    </div>
  )
}
