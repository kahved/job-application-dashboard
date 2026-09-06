import type { Application, ApplicationStatus } from "../types";
import { Link } from "react-router";

type ApplicationCardProps = {
    application: Application;
    onSelect: (value: Application) => void;
    onToggleActive: (value: number) => void;
};

const statusMessages: Record<ApplicationStatus, string> = {
    Applied: "Başvuru gönderildi",
    Interview: "Mülakat aşamasında",
    Offer: "Teklif alındı",
    Rejected: "Başvuru Reddedildi",
};

function ApplicationCard({
    application,
    onSelect,
    onToggleActive,
}: ApplicationCardProps) {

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
            <p>Durum açıklaması: {statusMessages[(application.status)]}</p>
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
