import "./VideoSection.css"
import video_1 from "../../assets/videos/video_1.mp4"

export default function VideoSection() {
  return (
    <div className="CP VideoSection_c">
      <p className="sectionTitle w-full">Project About</p>
      <div className=" AboutProject grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="videoCardContainer">
          <video controls>
              <source src={video_1} type="video/mp4" />
          </video>
        </div>
        <div className="AboutProjectContent">
            <p className="AboutProjectContentTitle mb-3">Program Description</p>
            <p className="AboutProjectContentDesc mb-5">CEA is a powerful Excel-based solution built with VBS and FX Excel to fix disorganized financial records. It streamlines the creation of purchase and sales invoices, updates inventory balances automatically, and provides clear analysis of supplier and customer accounts—saving time and reducing costly errors.</p>
        </div>
      </div>
    </div>
  )
}
