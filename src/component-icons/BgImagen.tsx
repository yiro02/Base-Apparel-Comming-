
import "./bg-imagen.css";

const BgImagen = ({ color }) => {
    return (
        <svg className="color" xmlns="http://www.w3.org/2000/svg" width="830" height="730">
            <path fill="url(#FF0303)" d="M0 800c48.557-184.991  167.048-301.57 355.473-349.737C543.898 402.096 688.074 252.008 788 0v800H0z"
                transform="rotate(180 394 400)" />
            <path fill="url(#FF0303)" d="M413 800c25.696-97.814 88.4-159.455 188.112-184.924C700.824 589.608 777.12 510.25 830 377v423H413z" />
        </svg>
    )
}
export default BgImagen;