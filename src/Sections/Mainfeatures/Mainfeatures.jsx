import "./Mainfeatures.css"
import DCard from "../../components/DCard/DCard";
import { PiMicrosoftExcelLogo,PiMicrosoftExcelLogoFill,PiMicrosoftExcelLogoDuotone } from "react-icons/pi";

export default function Mainfeatures() {
  return (
    <div className="CP mainContainer mainFeaturesContainer_c">
        <p className="sectionTitle w-full">Techno</p>
        <div className="features_c flex flex-wrap justify-center items-center gap-4">
            <DCard icon={<PiMicrosoftExcelLogoDuotone />} title="Excel function fx"/>
            <DCard icon={<PiMicrosoftExcelLogo />} title="Excel Sheet"/>
            <DCard icon={<PiMicrosoftExcelLogoFill />} title="Excel Ai"/>
        </div>
    </div>
  )
}
