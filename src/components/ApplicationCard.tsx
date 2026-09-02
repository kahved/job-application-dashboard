import type { Application, ApplicationStatus } from "../types";
import { Link } from "react-router";

type ApplicationCardProps = {
    application: Application;
    onSelect: (value: Application) => void;
    onToggleActive: (value: number) => void;
};

function ApplicationCard({
    application,
    onSelect,
    onToggleActive,
}: ApplicationCardProps) {
    function getStatusMessage(value: ApplicationStatus): string {
        switch (value) {
            case "Applied":
                return "Başvuru gönderildi";

            case "Interview":
                return "Mülakat aşamasında";

            case "Offer":
                return "Teklif alındı";

            case "Rejected":
                return "Başvuru Reddedildi";
        }
    }
    return (
        <article>
            <p>
                Başvuru
                <br />
                <button onClick={() => onSelect(application)}>Seç</button>
            </p>
            <p>Şirket: {application.company}</p>
            <p>Mevki: {application.position}</p>
            <p>Durum: {application.status}</p>
            <p>Durum açıklaması: {getStatusMessage(application.status)}</p>
            <p>Başvuru Sayısı: {application.applicationCount}</p>
            <p>
                Active: {application.active ? "true" : "false"}
                <button onClick={() => onToggleActive(application.id)}>
                    Active değiştir
                </button>
            </p>
            <Link to={`/applications/${application.id}`}>Detaya git</Link>
            <p>{application.notes ? application.notes : "Not bulunmuyor"}</p>
        </article>
    );
}

export default ApplicationCard;
